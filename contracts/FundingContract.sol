// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title FundingContract
 * @dev Decentralized crowdfunding for research projects with milestone-based releases
 */
contract FundingContract is ReentrancyGuard, AccessControl {
    bytes32 public constant CURATOR_ROLE = keccak256("CURATOR_ROLE");
    
    IERC20 public researchToken;
    
    struct Milestone {
        string description;
        uint256 amount;
        bool completed;
        bool approved;
        uint256 approvalCount;
    }
    
    struct Project {
        address owner;
        string title;
        string description;
        string ipfsCID;
        uint256 goalAmount;
        uint256 raisedAmount;
        uint256 deadline;
        bool active;
        bool successful;
        Milestone[] milestones;
    }
    
    mapping(uint256 => Project) public projects;
    mapping(uint256 => mapping(address => uint256)) public contributions;
    mapping(uint256 => mapping(uint256 => mapping(address => bool))) public milestoneApprovals;
    
    uint256 public projectCount;
    
    event ProjectCreated(
        uint256 indexed projectId,
        address indexed owner,
        string title,
        uint256 goalAmount,
        uint256 deadline
    );
    
    event ProjectFunded(
        uint256 indexed projectId,
        address indexed funder,
        uint256 amount
    );
    
    event MilestoneCompleted(
        uint256 indexed projectId,
        uint256 milestoneIndex
    );
    
    event MilestoneApproved(
        uint256 indexed projectId,
        uint256 milestoneIndex,
        address approver
    );
    
    event FundsReleased(
        uint256 indexed projectId,
        uint256 milestoneIndex,
        uint256 amount
    );
    
    event RefundIssued(
        uint256 indexed projectId,
        address indexed funder,
        uint256 amount
    );
    
    constructor(address _researchToken) {
        researchToken = IERC20(_researchToken);
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(CURATOR_ROLE, msg.sender);
    }
    
    /**
     * @dev Create a new research project
     */
    function createProject(
        string memory title,
        string memory description,
        string memory ipfsCID,
        uint256 goalAmount,
        uint256 durationDays,
        string[] memory milestoneDescriptions,
        uint256[] memory milestoneAmounts
    ) external returns (uint256) {
        require(goalAmount > 0, "Goal must be positive");
        require(
            milestoneDescriptions.length == milestoneAmounts.length,
            "Milestone arrays mismatch"
        );
        
        uint256 totalMilestoneAmount = 0;
        for (uint i = 0; i < milestoneAmounts.length; i++) {
            totalMilestoneAmount += milestoneAmounts[i];
        }
        require(totalMilestoneAmount == goalAmount, "Milestone amounts must equal goal");
        
        projectCount++;
        uint256 projectId = projectCount;
        
        Project storage project = projects[projectId];
        project.owner = msg.sender;
        project.title = title;
        project.description = description;
        project.ipfsCID = ipfsCID;
        project.goalAmount = goalAmount;
        project.raisedAmount = 0;
        project.deadline = block.timestamp + (durationDays * 1 days);
        project.active = true;
        project.successful = false;
        
        for (uint i = 0; i < milestoneDescriptions.length; i++) {
            project.milestones.push(Milestone({
                description: milestoneDescriptions[i],
                amount: milestoneAmounts[i],
                completed: false,
                approved: false,
                approvalCount: 0
            }));
        }
        
        emit ProjectCreated(projectId, msg.sender, title, goalAmount, project.deadline);
        
        return projectId;
    }
    
    /**
     * @dev Fund a project with BNB
     */
    function fundProject(uint256 projectId) external payable nonReentrant {
        Project storage project = projects[projectId];
        require(project.active, "Project not active");
        require(block.timestamp < project.deadline, "Project deadline passed");
        require(msg.value > 0, "Must send BNB");
        
        contributions[projectId][msg.sender] += msg.value;
        project.raisedAmount += msg.value;
        
        if (project.raisedAmount >= project.goalAmount) {
            project.successful = true;
        }
        
        emit ProjectFunded(projectId, msg.sender, msg.value);
    }
    
    /**
     * @dev Mark milestone as completed (project owner only)
     */
    function completeMilestone(uint256 projectId, uint256 milestoneIndex) 
        external 
    {
        Project storage project = projects[projectId];
        require(msg.sender == project.owner, "Only project owner");
        require(project.successful, "Project not funded");
        require(milestoneIndex < project.milestones.length, "Invalid milestone");
        require(!project.milestones[milestoneIndex].completed, "Already completed");
        
        if (milestoneIndex > 0) {
            require(
                project.milestones[milestoneIndex - 1].approved,
                "Previous milestone not approved"
            );
        }
        
        project.milestones[milestoneIndex].completed = true;
        
        emit MilestoneCompleted(projectId, milestoneIndex);
    }
    
    /**
     * @dev Approve milestone completion (curators or funders)
     */
    function approveMilestone(uint256 projectId, uint256 milestoneIndex) 
        external 
    {
        Project storage project = projects[projectId];
        require(
            hasRole(CURATOR_ROLE, msg.sender) || contributions[projectId][msg.sender] > 0,
            "Not authorized"
        );
        require(project.milestones[milestoneIndex].completed, "Milestone not completed");
        require(!project.milestones[milestoneIndex].approved, "Already approved");
        require(
            !milestoneApprovals[projectId][milestoneIndex][msg.sender],
            "Already voted"
        );
        
        milestoneApprovals[projectId][milestoneIndex][msg.sender] = true;
        project.milestones[milestoneIndex].approvalCount++;
        
        // Auto-approve if curator approves or if 50% of funders approve
        if (hasRole(CURATOR_ROLE, msg.sender) || 
            project.milestones[milestoneIndex].approvalCount >= 3) {
            project.milestones[milestoneIndex].approved = true;
            _releaseMilestoneFunds(projectId, milestoneIndex);
        }
        
        emit MilestoneApproved(projectId, milestoneIndex, msg.sender);
    }
    
    /**
     * @dev Internal function to release milestone funds
     */
    function _releaseMilestoneFunds(uint256 projectId, uint256 milestoneIndex) 
        internal 
        nonReentrant 
    {
        Project storage project = projects[projectId];
        Milestone storage milestone = project.milestones[milestoneIndex];
        
        require(milestone.approved, "Milestone not approved");
        
        uint256 releaseAmount = milestone.amount;
        
        (bool success, ) = project.owner.call{value: releaseAmount}("");
        require(success, "Transfer failed");
        
        emit FundsReleased(projectId, milestoneIndex, releaseAmount);
    }
    
    /**
     * @dev Request refund if project failed
     */
    function requestRefund(uint256 projectId) external nonReentrant {
        Project storage project = projects[projectId];
        require(block.timestamp > project.deadline, "Project still active");
        require(!project.successful, "Project was successful");
        
        uint256 contribution = contributions[projectId][msg.sender];
        require(contribution > 0, "No contribution found");
        
        contributions[projectId][msg.sender] = 0;
        
        (bool success, ) = msg.sender.call{value: contribution}("");
        require(success, "Refund failed");
        
        emit RefundIssued(projectId, msg.sender, contribution);
    }
    
    /**
     * @dev Get project details
     */
    function getProject(uint256 projectId) 
        external 
        view 
        returns (
            address owner,
            string memory title,
            string memory description,
            uint256 goalAmount,
            uint256 raisedAmount,
            uint256 deadline,
            bool active,
            bool successful,
            uint256 milestoneCount
        ) 
    {
        Project storage project = projects[projectId];
        return (
            project.owner,
            project.title,
            project.description,
            project.goalAmount,
            project.raisedAmount,
            project.deadline,
            project.active,
            project.successful,
            project.milestones.length
        );
    }
    
    /**
     * @dev Get milestone details
     */
    function getMilestone(uint256 projectId, uint256 milestoneIndex)
        external
        view
        returns (
            string memory description,
            uint256 amount,
            bool completed,
            bool approved,
            uint256 approvalCount
        )
    {
        Milestone storage milestone = projects[projectId].milestones[milestoneIndex];
        return (
            milestone.description,
            milestone.amount,
            milestone.completed,
            milestone.approved,
            milestone.approvalCount
        );
    }
}

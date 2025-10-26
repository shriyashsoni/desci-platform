// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title ReputationToken
 * @dev Soulbound (non-transferable) reputation token
 * Earned through validated contributions to the platform
 */
contract ReputationToken is ERC20, AccessControl {
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    
    event ReputationAwarded(address indexed to, uint256 amount, string reason);
    event ReputationRevoked(address indexed from, uint256 amount, string reason);
    
    constructor() ERC20("Reputation", "REP") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
    }
    
    /**
     * @dev Override transfer to make token non-transferable (soulbound)
     * Only minting (from == 0) and burning (to == 0) are allowed
     */
    function _update(address from, address to, uint256 value) internal virtual override {
        require(
            from == address(0) || to == address(0),
            "ReputationToken: non-transferable (soulbound)"
        );
        super._update(from, to, value);
    }
    
    /**
     * @dev Award reputation to a user
     * @param to Address to receive reputation
     * @param amount Amount of reputation to award
     * @param reason Reason for awarding reputation
     */
    function awardReputation(
        address to,
        uint256 amount,
        string memory reason
    ) external onlyRole(MINTER_ROLE) {
        _mint(to, amount);
        emit ReputationAwarded(to, amount, reason);
    }
    
    /**
     * @dev Revoke reputation from a user
     * @param from Address to revoke reputation from
     * @param amount Amount of reputation to revoke
     * @param reason Reason for revoking reputation
     */
    function revokeReputation(
        address from,
        uint256 amount,
        string memory reason
    ) external onlyRole(MINTER_ROLE) {
        _burn(from, amount);
        emit ReputationRevoked(from, amount, reason);
    }
}

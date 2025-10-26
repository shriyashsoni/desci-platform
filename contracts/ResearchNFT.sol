// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Royalty.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title ResearchNFT
 * @dev NFT representing research papers and datasets
 * Includes royalty support for authors
 */
contract ResearchNFT is ERC721URIStorage, ERC721Royalty, AccessControl {
    using Counters for Counters.Counter;
    
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    
    Counters.Counter private _tokenIds;
    
    struct ResearchMetadata {
        string title;
        address[] authors;
        uint256 timestamp;
        string ipfsCID;
        string category;
    }
    
    mapping(uint256 => ResearchMetadata) public researchData;
    
    event ResearchMinted(
        uint256 indexed tokenId,
        address indexed author,
        string title,
        string ipfsCID
    );
    
    constructor() ERC721("Research Paper", "RPAPER") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
    }
    
    /**
     * @dev Mint a new research NFT
     * @param author Primary author address
     * @param coAuthors Array of co-author addresses
     * @param title Research title
     * @param ipfsURI IPFS URI for the research content
     * @param category Research category
     * @param royaltyBps Royalty basis points (e.g., 500 = 5%)
     */
    function mintResearch(
        address author,
        address[] memory coAuthors,
        string memory title,
        string memory ipfsURI,
        string memory category,
        uint96 royaltyBps
    ) external onlyRole(MINTER_ROLE) returns (uint256) {
        _tokenIds.increment();
        uint256 newTokenId = _tokenIds.current();
        
        _safeMint(author, newTokenId);
        _setTokenURI(newTokenId, ipfsURI);
        _setTokenRoyalty(newTokenId, author, royaltyBps);
        
        address[] memory allAuthors = new address[](coAuthors.length + 1);
        allAuthors[0] = author;
        for (uint i = 0; i < coAuthors.length; i++) {
            allAuthors[i + 1] = coAuthors[i];
        }
        
        researchData[newTokenId] = ResearchMetadata({
            title: title,
            authors: allAuthors,
            timestamp: block.timestamp,
            ipfsCID: ipfsURI,
            category: category
        });
        
        emit ResearchMinted(newTokenId, author, title, ipfsURI);
        
        return newTokenId;
    }
    
    /**
     * @dev Get research metadata
     */
    function getResearchMetadata(uint256 tokenId) 
        external 
        view 
        returns (ResearchMetadata memory) 
    {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        return researchData[tokenId];
    }
    
    /**
     * @dev Get total number of minted research papers
     */
    function totalSupply() external view returns (uint256) {
        return _tokenIds.current();
    }
    
    // Override required functions
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }
    
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721URIStorage, ERC721Royalty, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}

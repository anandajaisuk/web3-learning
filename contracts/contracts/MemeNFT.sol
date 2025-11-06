// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MemeNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;
    
    struct MemeInfo {
        string name;
        string description;
        string imageUri;
        uint256 timestamp;
        address creator;
        bytes32 transactionHash; // Store transaction hash in contract
    }
    
    mapping(uint256 => MemeInfo) public memeInfo;
    
    event MemeMinted(
        uint256 indexed tokenId,
        address indexed creator,
        string name,
        string imageUri,
        bytes32 transactionHash
    );
    
    constructor(address initialOwner) ERC721("MemeNFT", "MEME") Ownable(initialOwner) {
        _nextTokenId = 1;
    }
    
    function safeMint(
        address to,
        string memory name,
        string memory description,
        string memory uri,
        bytes32 txHash
    ) public returns (uint256) {
        uint256 tokenId = _nextTokenId;
        _nextTokenId++;
        
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        
        memeInfo[tokenId] = MemeInfo({
            name: name,
            description: description,
            imageUri: uri,
            timestamp: block.timestamp,
            creator: msg.sender,
            transactionHash: txHash
        });
        
        emit MemeMinted(tokenId, msg.sender, name, uri, txHash);
        
        return tokenId;
    }
    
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
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
    
    function totalSupply() public view returns (uint256) {
        return _nextTokenId - 1;
    }
    
    function getMemeInfo(uint256 tokenId) public view returns (MemeInfo memory) {
        return memeInfo[tokenId];
    }
}


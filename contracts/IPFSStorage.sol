// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title IPFSStorage
 * @dev Store and retrieve IPFS content identifiers (CIDs) on the Ethereum blockchain
 */
contract IPFSStorage {
    
    // Struct to store file information
    struct FileRecord {
        string cid;
        address uploader;
        uint256 timestamp;
    }
    
    // Mapping to store file records by ID
    mapping(uint256 => FileRecord) public fileRecords;
    
    // Counter for file IDs
    uint256 public fileCount = 0;
    
    // Event emitted when a new file is stored
    event FileCIDStored(uint256 indexed fileId, string cid, address indexed uploader, uint256 timestamp);
    
    // Event emitted when a CID is retrieved
    event CIDRetrieved(uint256 indexed fileId, string cid, address indexed requester);
    
    /**
     * @dev Store a new IPFS CID on the blockchain
     * @param _cid The IPFS content identifier
     */
    function storeCID(string memory _cid) public {
        require(bytes(_cid).length > 0, "CID cannot be empty");
        
        fileRecords[fileCount] = FileRecord({
            cid: _cid,
            uploader: msg.sender,
            timestamp: block.timestamp
        });
        
        emit FileCIDStored(fileCount, _cid, msg.sender, block.timestamp);
        fileCount++;
    }
    
    /**
     * @dev Retrieve a stored IPFS CID by file ID
     * @param _fileId The ID of the file record
     * @return The IPFS CID
     */
    function getCID(uint256 _fileId) public returns (string memory) {
        require(_fileId < fileCount, "File ID does not exist");
        
        FileRecord memory record = fileRecords[_fileId];
        emit CIDRetrieved(_fileId, record.cid, msg.sender);
        
        return record.cid;
    }
    
    /**
     * @dev Get file record details
     * @param _fileId The ID of the file record
     * @return cid The IPFS CID
     * @return uploader The address of the uploader
     * @return timestamp The timestamp when the file was stored
     */
    function getFileRecord(uint256 _fileId) public view returns (string memory cid, address uploader, uint256 timestamp) {
        require(_fileId < fileCount, "File ID does not exist");
        
        FileRecord memory record = fileRecords[_fileId];
        return (record.cid, record.uploader, record.timestamp);
    }
    
    /**
     * @dev Get the total number of stored files
     * @return Total count of file records
     */
    function getFileCount() public view returns (uint256) {
        return fileCount;
    }
}

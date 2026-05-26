// Retrieve CID from Ethereum smart contract on Sepolia
import dotenv from 'dotenv';
import Web3 from 'web3';

dotenv.config();

// IPFSStorage Contract ABI (read-only methods)
const CONTRACT_ABI = [
  {
    "inputs": [{"internalType": "uint256", "name": "_fileId", "type": "uint256"}],
    "name": "getCID",
    "outputs": [{"internalType": "string", "name": "", "type": "string"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "_fileId", "type": "uint256"}],
    "name": "getFileRecord",
    "outputs": [
      {"internalType": "string", "name": "cid", "type": "string"},
      {"internalType": "address", "name": "uploader", "type": "address"},
      {"internalType": "uint256", "name": "timestamp", "type": "uint256"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getFileCount",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  }
];

async function getCIDFromChain(fileId) {
  try {
    // Initialize Web3 with Sepolia testnet
    const web3 = new Web3(`https://sepolia.infura.io/v3/${process.env.INFURA_PROJECT_ID}`);
    
    const contractAddress = process.env.CONTRACT_ADDRESS;
    if (!contractAddress || contractAddress === 'your_contract_address_here') {
      throw new Error('CONTRACT_ADDRESS not configured in .env');
    }
    
    console.log('📖 Retrieving CID from Sepolia testnet...');
    console.log('File ID:', fileId);
    console.log('Contract:', contractAddress);
    
    // Create contract instance
    const contract = new web3.eth.Contract(CONTRACT_ABI, contractAddress);
    
    // Get file record details
    const fileRecord = await contract.methods.getFileRecord(fileId).call();
    
    console.log('\n✅ File Record Retrieved:');
    console.log('CID:', fileRecord.cid);
    console.log('Uploader:', fileRecord.uploader);
    console.log('Timestamp:', new Date(parseInt(fileRecord.timestamp) * 1000).toISOString());
    
    return fileRecord;
  } catch (error) {
    console.error('❌ Error retrieving CID from chain:', error.message);
    process.exit(1);
  }
}

// Get file ID from command line
const fileId = process.argv[2] || '0';
getCIDFromChain(fileId);

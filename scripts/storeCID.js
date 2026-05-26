// Store CID in Ethereum smart contract on Sepolia
import dotenv from 'dotenv';
import Web3 from 'web3';

dotenv.config();

// IPFSStorage Contract ABI
const CONTRACT_ABI = [
  {
    "inputs": [{"internalType": "string", "name": "_cid", "type": "string"}],
    "name": "storeCID",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

async function storeCIDOnChain(cid) {
  try {
    // Initialize Web3 with Sepolia testnet
    const web3 = new Web3(`https://sepolia.infura.io/v3/${process.env.INFURA_PROJECT_ID}`);
    
    // Create account from private key
    const account = web3.eth.accounts.privateKeyToAccount(`0x${process.env.PRIVATE_KEY}`);
    web3.eth.accounts.wallet.add(account);
    
    const contractAddress = process.env.CONTRACT_ADDRESS;
    if (!contractAddress || contractAddress === 'your_contract_address_here') {
      throw new Error('CONTRACT_ADDRESS not configured in .env');
    }
    
    console.log('📝 Storing CID on Sepolia testnet...');
    console.log('CID:', cid);
    console.log('Account:', account.address);
    console.log('Contract:', contractAddress);
    
    // Create contract instance
    const contract = new web3.eth.Contract(CONTRACT_ABI, contractAddress);
    
    // Prepare transaction data
    const txData = contract.methods.storeCID(cid).encodeABI();
    
    // Get gas price from network
    const gasPrice = await web3.eth.getGasPrice();
    console.log('Gas price:', web3.utils.fromWei(gasPrice, 'gwei'), 'gwei');
    
    // Estimate gas
    const gasEstimate = await web3.eth.estimateGas({
      from: account.address,
      to: contractAddress,
      data: txData
    });
    console.log('Estimated gas:', gasEstimate);
    
    // Build transaction
    const tx = {
      from: account.address,
      to: contractAddress,
      data: txData,
      gas: gasEstimate,
      gasPrice: gasPrice,
      nonce: await web3.eth.getTransactionCount(account.address)
    };
    
    // Sign and send transaction
    const signedTx = await web3.eth.accounts.signTransaction(tx, `0x${process.env.PRIVATE_KEY}`);
    const receipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);
    
    console.log('✅ CID stored successfully!');
    console.log('Transaction hash:', receipt.transactionHash);
    console.log('Block number:', receipt.blockNumber);
    
    return true;
  } catch (error) {
    console.error('❌ Error storing CID on chain:', error.message);
    process.exit(1);
  }
}

// Get CID from command line or use default
const cid = process.argv[2] || 'bafkreigtu6u5i3tf2r5fgjvxobllklaqxdy4kyw7jd4bfwqmco6hn5ppsy';
storeCIDOnChain(cid);

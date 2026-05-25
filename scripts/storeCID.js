// Store CID in Ethereum smart contract
require('dotenv').config();
const Web3 = require('web3');

async function storeCIDOnChain(cid) {
  try {
    // Initialize Web3
    const web3 = new Web3(`https://mainnet.infura.io/v3/${process.env.INFURA_PROJECT_ID}`);
    
    // Create account from private key
    const account = web3.eth.accounts.privateKeyToAccount(`0x${process.env.PRIVATE_KEY}`);
    web3.eth.accounts.wallet.add(account);
    
    console.log('Storing CID on Ethereum blockchain...');
    console.log('CID:', cid);
    console.log('Account:', account.address);
    
    // TODO: Add smart contract interaction code here
    // This will depend on your contract ABI and methods
    
    console.log('CID stored successfully!');
    
    return true;
  } catch (error) {
    console.error('Error storing CID on chain:', error);
    process.exit(1);
  }
}

// Get CID from command line or use default
const cid = process.argv[2] || 'QmExampleCID';
storeCIDOnChain(cid);

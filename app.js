let web3;
let contract;

// 🔴 Replace with your values
const contractAddress = "0x446FA4Ce76a2058ec419a56f45543161397E4372";

const abi = [
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_hash",
                "type": "string"
            }
        ],
        "name": "storeHash",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "ipfsHash",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

window.onload = async () => {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        await window.ethereum.request({ method: "eth_requestAccounts" });

        contract = new web3.eth.Contract(abi, contractAddress);

        console.log("Connected to MetaMask");
        document.getElementById("output").innerText = "✅ Connected to MetaMask";
    } else {
        alert("Please install MetaMask");
        document.getElementById("output").innerText = "❌ MetaMask not detected";
    }
};

// 🔹 Connect Wallet
async function connectWallet() {
    try {
        if (!window.ethereum) {
            document.getElementById("output").innerText = "❌ MetaMask not installed";
            return;
        }
        
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        web3 = new Web3(window.ethereum);
        contract = new web3.eth.Contract(abi, contractAddress);
        
        document.getElementById("account").innerText = accounts[0].substring(0, 6) + "..." + accounts[0].substring(38);
        document.getElementById("network").innerText = "Sepolia Testnet";
        document.getElementById("output").innerText = `✅ Connected: ${accounts[0]}`;
    } catch (error) {
        document.getElementById("output").innerText = `❌ Error: ${error.message}`;
    }
}

// 🔹 Store Hash
async function storeHash() {
    try {
        const hash = document.getElementById("hashInput").value;
        
        if (!hash) {
            document.getElementById("output").innerText = "❌ Please enter a hash/CID";
            return;
        }
        
        if (!web3) {
            document.getElementById("output").innerText = "❌ Please connect wallet first";
            return;
        }

        document.getElementById("output").innerText = "⏳ Storing hash...";
        
        const accounts = await web3.eth.getAccounts();

        const tx = await contract.methods.storeHash(hash).send({
            from: accounts[0],
            gas: 300000
        });

        document.getElementById("output").innerText = `✅ Hash Stored!<br><strong>Tx:</strong> ${tx.transactionHash}<br><strong>Block:</strong> ${tx.blockNumber}`;
        document.getElementById("hashInput").value = "";
    } catch (error) {
        document.getElementById("output").innerText = `❌ Error: ${error.message}`;
    }
}

// 🔹 Get Hash
async function getHash() {
    try {
        document.getElementById("output").innerText = "⏳ Retrieving...";

        const result = await contract.methods.ipfsHash().call();
        
        document.getElementById("output").innerText = `✅ Stored Hash:<br><strong>${result}</strong>`;
    } catch (error) {
        document.getElementById("output").innerText = `❌ Error: ${error.message}`;
    }
}

// 🔹 Get File Count
async function getFileCount() {
    try {
        document.getElementById("output").innerText = "⏳ Retrieving...";

        const result = await contract.methods.ipfsHash().call();
        
        document.getElementById("output").innerText = `✅ Current Hash:<br><strong>${result}</strong>`;
    } catch (error) {
        document.getElementById("output").innerText = `❌ Error: ${error.message}`;
    }
}

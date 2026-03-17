window.CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
window.CONTRACT_ABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "name", "type": "string" },
      { "internalType": "uint256", "name": "price", "type": "uint256" },
      { "internalType": "string", "name": "iconURL", "type": "string" }
    ],
    "name": "addIcon",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "iconId", "type": "uint256" }],
    "name": "buyIcon",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "iconCount",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "name": "icons",
    "outputs": [
      { "internalType": "uint256", "name": "id", "type": "uint256" },
      { "internalType": "string", "name": "name", "type": "string" },
      { "internalType": "uint256", "name": "price", "type": "uint256" },
      { "internalType": "address payable", "name": "seller", "type": "address" },
      { "internalType": "string", "name": "iconURL", "type": "string" },
      { "internalType": "bool", "name": "sold", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

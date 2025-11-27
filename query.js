const axios = require("axios");

//const URL="https://gateway.thegraph.com/api/[SUBGRAPH_API_KEY]/subgraphs/id/DiYPVdygkfjDWhbxGSqAQxwBKmfKnkWQojqeM2rkLb3G"; // ETH MAINNET


//const URL="https://gateway.thegraph.com/api/[SUBGRAPH_API_KEY]/subgraphs/id/FbCGRftH4a3yZugY7TnbYgPJVEv2LvMT6oF1fxPe9aJM"; //ARBITRUM NETWORK 
const query=

` {
  pool(id: "0xc6962004f452be9203591991d15f6b388e09e8d0"){
    tick
    token0 {
      symbol
      id
      decimals
    }
    token1 {
      symbol
      id
      decimals
    }
    feeTier
    sqrtPrice
    liquidity
  }
}
`

axios
  .post(URL, { query }, { headers: { "Content-Type": "application/json" } })
  .then((result) => {
    console.log(JSON.stringify(result.data, null, 2));
  })
  .catch(console.error);
// {
//   token(id:"0x1f9840a85d5af5bf1d1762f925bdaddc4201f984") {
//     symbol
//     name
//     decimals
//     volumeUSD
//     poolCount
//   }


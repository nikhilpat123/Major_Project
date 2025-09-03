import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { ThirdwebProvider } from "thirdweb";
import { StateContextProvider } from "./context";
import App from "./App";
import "./index.css";
import { defineChain } from "thirdweb/chains";

export const megaeth = defineChain({
  id: 6342, // ✅ correct key (not chainId)
  name: "MEGA Testnet",
  nativeCurrency: {
    name: "MEGA Testnet Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpc: ["https://carrot.megaeth.com/rpc"], // ✅ must be array
  blockExplorers: [
    {
      name: "Performance Dashboard",
      url: "https://uptime.megaeth.com",
    },
    {
      name: "Community Explorer",
      url: "https://megaexplorer.xyz",
    },
  ],
  slug: "mega-testnet", // ✅ required
});

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <ThirdwebProvider
    clientId={import.meta.env.VITE_CLIENT_ID}
    activeChain={megaeth}
  >
    <Router>
      <StateContextProvider>
        <App />
      </StateContextProvider>
    </Router>
  </ThirdwebProvider>
);

// import React from "react";
// import { defineChain } from "thirdweb/chains";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter as Router } from "react-router-dom";
// import { ThirdwebProvider } from "@thirdweb-dev/react"; // still fine to use this package

// import { StateContextProvider } from "./context";
// import App from "./App";
// import "./index.css";

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(
//   <ThirdwebProvider
//     clientId={import.meta.env.VITE_CLIENT_ID} // ✅ add clientId from .env
//     activeChain={defineChain(6342)} // ✅ or use defineChain if custom
//   >
//     <Router>
//       <StateContextProvider>
//         <App />
//       </StateContextProvider>
//     </Router>
//   </ThirdwebProvider>
// );

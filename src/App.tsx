import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Buffer } from "buffer";
import { useEffect } from "react";
import { useWeb3React } from "@web3-react/core";

import "react-toastify/dist/ReactToastify.css";

import Routers from "./components/Router";
import MetmaskContextProvider from "./contexts/MetmaskContextProvider";
import AuthContextProvider from "./contexts/AuthContext";
import Web3Status from "./components/web3/Web3Status";
import { getLastConnectedWallet } from "./hooks/user";
import connectors from "./connectors";
// import WinnerTable from "./components/winner/WinnerTable";

function App() {
  const { connector, isActive } = useWeb3React();

  // Auto-reconnect on page load
  useEffect(() => {
    const autoReconnect = async () => {
      const lastWalletId = getLastConnectedWallet();
      if (lastWalletId && !isActive) {
        try {
          // Find the corresponding connector based on the saved ID
          let targetConnector = null;
          
          if (lastWalletId === "injected") {
            // Try MetaMask first, then Coinbase if MetaMask fails
            const metaMaskConnector = connectors[0][0]; // MetaMask is first
            const coinbaseConnector = connectors[2][0]; // Coinbase is third
            
            // Try to activate MetaMask first
            try {
              await metaMaskConnector.activate();
              targetConnector = metaMaskConnector;
            } catch (metaMaskError) {
              console.log("MetaMask auto-reconnect failed, trying Coinbase...");
              // If MetaMask fails, try Coinbase
              try {
                await coinbaseConnector.activate();
                targetConnector = coinbaseConnector;
              } catch (coinbaseError) {
                console.error("Both MetaMask and Coinbase auto-reconnect failed");
              }
            }
          } else if (lastWalletId === "wallet_connect") {
            // WalletConnect connector
            const walletConnectConnector = connectors[1][0]; // WalletConnect is second
            await walletConnectConnector.activate();
            targetConnector = walletConnectConnector;
          }

          if (targetConnector) {
            console.log("Auto-reconnected successfully with:", lastWalletId);
          }
        } catch (error) {
          console.error("Auto-reconnect failed:", error);
        }
      }
    };

    autoReconnect();
  }, [connector, isActive]);

  if (!(window as any).Buffer) (window as any).Buffer = Buffer;
  return (
    <MetmaskContextProvider>
      <AuthContextProvider>
        <div className="absolute w-screen" id="dashboard">
          <BrowserRouter>
            <Routers />
          </BrowserRouter>
        </div>
        <Web3Status />
        <ToastContainer />
      </AuthContextProvider>
    </MetmaskContextProvider>
  );
}

export default App;

import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { toast } from "react-toastify";

import { coinbaseWallet } from "../../connectors/coinbaseWallet";
import { metaMask } from "../../connectors/metaMask";
import { walletConnect } from "../../connectors/walletConnect";
import { saveConnectionState } from "../../hooks/user";

import Coinbase from "../../assets/wallet/Coinbase.svg";
import WalletConnect from "../../assets/wallet/WalletConnect.svg";
import { SxProps } from "@mui/material";

interface ConnectModalProps {
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedWallet: React.Dispatch<
    React.SetStateAction<"MetaMask" | "WalletConnect" | "Coinbase" | null>
  >;
}
const ConnectWallet: React.FC<ConnectModalProps> = ({
  isModalOpen,
  setIsModalOpen,
  setSelectedWallet,
}) => {
  // 1. Add the loading state
  const [isConnecting, setIsConnecting] = useState(false);
  // 1. Add the error handler function
  const handleWalletError = (error: any, walletType: string) => {
    console.error("Wallet connection error:", error); // Keep the log for debugging

    const errorMessages: { [key: string]: string } = {
      'metamask': 'Please install MetaMask extension or check if it\'s unlocked',
      'walletconnect': 'WalletConnect connection failed. Please try again.',
      'coinbase': 'Please install Coinbase Wallet or check if it\'s unlocked'
    };

    const message = errorMessages[walletType.toLowerCase()] || 'Connection failed. Please try again.';
    toast.error(message);
  };

  const activateConnector = async (label: string) => {
    // 2. Set loading to true before connecting
    setIsConnecting(true);
    try {
      switch (label) {
        case "MetaMask":
          await metaMask.activate();
          setSelectedWallet(label);
          saveConnectionState("injected");
          break;

        case "WalletConnect":
          await walletConnect.activate();
          setSelectedWallet(label);
          saveConnectionState("wallet_connect");
          break;

        case "Coinbase":
          await coinbaseWallet.activate();
          setSelectedWallet(label);
          saveConnectionState("injected");
          break;

        default:
          break;
      }
    } catch (error) {
      // 3. THIS IS THE KEY CHANGE: Call the new handler
      handleWalletError(error, label);
    } finally {
      // IMPORTANT: Set loading to false in a `finally` block
      // so it resets even if the connection fails.
      setIsConnecting(false);
    }
  };
  const style: SxProps = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 450,
    boxShadow: 24,
  };
  return (
    <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
      <Box sx={style} className="p-6 bg-custom-gradient w-fit rounded-2xl">
        <div className="text-3xl font-semibold text-white font-poppins">
          Connect a wallet
        </div>
        <div>
          <p className="self-start text-base leading-10 text-gray-300 font-inter">
            Don't have an account?
            <a
              href="#aa"
              className="ml-1 font-semibold text-primary-900-high-emphasis"
            >
              Register here
            </a>
          </p>
          <div className="flex flex-col gap-4 mt-6">
            <button 
              className="flex items-center w-full p-2 border border-gray-600 border-solid"
              onClick={() => activateConnector("Coinbase")}
              disabled={isConnecting}
            >
              <img src={Coinbase} alt="Coinbase" />
              <div
                className="px-10 text-lg font-semibold text-center text-white font-inter"
              >
                {isConnecting ? 'Connecting...' : 'Continue with Coinbase'}
              </div>
            </button>
            <button 
              className="flex items-center w-full p-1 border border-gray-600 border-solid"
              onClick={() => activateConnector("WalletConnect")}
              disabled={isConnecting}
            >
              <img src={WalletConnect} alt="WalletConnect" />
              <div
                className="px-10 text-lg font-semibold text-center text-white font-inter"
              >
                {isConnecting ? 'Connecting...' : 'Continue with WalletConnect'}
              </div>
            </button>
          </div>
        </div>
      </Box>
    </Modal>
  );
};

export default ConnectWallet;

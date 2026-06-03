import React, { useEffect, useState } from "react";
import { useWeb3React } from "@web3-react/core";
import MoralisDappContext from "./context";

function MoralisDappProvider({ children }) {
  const { account, chainId: web3ChainId } = useWeb3React();
  const [walletAddress, setWalletAddress] = useState();
  const [chainId, setChainId] = useState();

  // Listen to wallet events
  useEffect(() => {
    if (!window.ethereum) return;

    window.ethereum.on("accountsChanged", (accounts) => {
      setWalletAddress(accounts[0]);
    });

    window.ethereum.on("chainChanged", (chain) => {
      setChainId(chain);
    });
  }, []);

  // Sync address and chainId from web3-react
  useEffect(() => {
    setWalletAddress(account || window.ethereum?.selectedAddress);
    setChainId(web3ChainId ? `0x${web3ChainId.toString(16)}` : window.ethereum?.chainId);
  }, [account, web3ChainId]);

  return (
    <MoralisDappContext.Provider value={{ walletAddress, chainId }}>
      {children}
    </MoralisDappContext.Provider>
  );
}

function useMoralisDapp() {
  const context = React.useContext(MoralisDappContext);
  if (context === undefined) {
    throw new Error("useMoralisDapp must be used within a MoralisDappProvider");
  }
  return context;
}

export { MoralisDappProvider, useMoralisDapp };

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ethers } from 'ethers';

const WalletContext = createContext({
  account: null,
  provider: null,
  signer: null,
  chainId: null,
  isConnected: false,
  isCorrectNetwork: false,
  shortAddress: null,
  connectWallet: async () => {},
  disconnectWallet: () => {},
  switchToBaseSepolia: async () => {},
});

const TARGET_CHAIN_ID = '0x14A34';
const TARGET_CHAIN_DEC = 84532;

export function WalletProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [chainId, setChainId] = useState(null);

  const isConnected = Boolean(account && provider && signer);
  const isCorrectNetwork = chainId === TARGET_CHAIN_DEC.toString();
  const shortAddress = account ? `${account.slice(0, 6)}...${account.slice(-4)}` : null;

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      throw new Error('MetaMask is required to connect a wallet.');
    }

    const ethereum = window.ethereum;
    const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
    const newProvider = new ethers.BrowserProvider(ethereum);
    const newSigner = await newProvider.getSigner();
    const network = await newProvider.getNetwork();

    setAccount(accounts[0]);
    setProvider(newProvider);
    setSigner(newSigner);
    setChainId(network.chainId.toString());

    if (network.chainId !== TARGET_CHAIN_DEC) {
      await switchToBaseSepolia();
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setProvider(null);
    setSigner(null);
    setChainId(null);
  }, []);

  const switchToBaseSepolia = useCallback(async () => {
    if (!window.ethereum) {
      throw new Error('MetaMask is required to switch networks.');
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: TARGET_CHAIN_ID }],
      });
    } catch (error) {
      if (error?.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: TARGET_CHAIN_ID,
              chainName: 'Base Sepolia',
              nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
              rpcUrls: ['https://sepolia.base.org'],
              blockExplorerUrls: ['https://sepolia.base.org/'],
            },
          ],
        });
      } else {
        throw error;
      }
    }
  }, []);

  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      setAccount(accounts[0] || null);
      if (!accounts[0]) {
        disconnectWallet();
      }
    };

    const handleChainChanged = (chainIdValue) => {
      setChainId(Number(chainIdValue).toString());
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [disconnectWallet]);

  const value = useMemo(
    () => ({
      account,
      provider,
      signer,
      chainId,
      isConnected,
      isCorrectNetwork,
      shortAddress,
      connectWallet,
      disconnectWallet,
      switchToBaseSepolia,
    }),
    [account, provider, signer, chainId, isConnected, isCorrectNetwork, shortAddress, connectWallet, disconnectWallet, switchToBaseSepolia],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  return useContext(WalletContext);
}

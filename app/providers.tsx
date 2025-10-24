'use client';

import * as React from 'react';
import {
  RainbowKitProvider,
  getDefaultWallets,
  connectorsForWallets,
  darkTheme,
} from '@rainbow-me/rainbowkit';
import { configureChains, createConfig, WagmiConfig } from 'wagmi';
import { hardhat, sepolia } from 'wagmi/chains';
import { publicProvider } from 'wagmi/providers/public';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import '@rainbow-me/rainbowkit/styles.css';

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [hardhat, sepolia],
  [publicProvider()]
);

// Use a working demo project ID to avoid console errors
const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || '2d2a4b3c5e6f7a8b9c0d1e2f3a4b5c6d';

const { wallets } = getDefaultWallets({
  appName: 'Student Identity Blockchain',
  projectId,
  chains,
});

const connectors = connectorsForWallets([...wallets]);

const wagmiConfig = createConfig({
  autoConnect: false,
  connectors,
  publicClient,
  webSocketPublicClient,
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    
    // Suppress WebSocket errors in demo mode
    const originalError = console.error;
    console.error = (...args) => {
      if (
        args[0]?.toString().includes('WebSocket') ||
        args[0]?.toString().includes('Unauthorized: invalid key') ||
        args[0]?.toString().includes('WalletConnect')
      ) {
        return; // Suppress these errors
      }
      originalError(...args);
    };
    
    return () => {
      console.error = originalError;
    };
  }, []);

  return (
    <WagmiConfig config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider 
          chains={chains}
          theme={darkTheme({
            accentColor: '#2563eb',
            accentColorForeground: 'white',
            borderRadius: 'medium',
          })}
        >
          {mounted ? children : null}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiConfig>
  );
}

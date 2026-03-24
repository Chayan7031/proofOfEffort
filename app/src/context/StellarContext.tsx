import { createContext, useContext, useState, useEffect } from 'react';
import { isConnected, getAddress } from '@stellar/freighter-api';

interface StellarContextType {
  publicKey: string | null;
  connecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  network: string;
}

const StellarContext = createContext<StellarContextType | undefined>(undefined);

export const StellarProvider = ({ children }: { children: React.ReactNode }) => {
  const [publicKey, setPublicKey] = useState<string | null>(() => localStorage.getItem('poe_wallet'));
  const [connecting, setConnecting] = useState(false);
  const [network] = useState('TESTNET');

  // Auto-reconnect on page load if previously connected
  useEffect(() => {
    const savedWallet = localStorage.getItem('poe_wallet');
    if (savedWallet) {
      // Verify it's still valid
      isConnected().then(res => {
        if (res && res.isConnected) {
          setPublicKey(savedWallet);
        } else {
          localStorage.removeItem('poe_wallet');
          setPublicKey(null);
        }
      });
    }
  }, []);

  const connect = async () => {
    setConnecting(true);
    try {
      const connectionStatus = await isConnected();
      if (connectionStatus && connectionStatus.isConnected) {
        const addressResponse = await getAddress();
        if (addressResponse && addressResponse.address) {
          setPublicKey(addressResponse.address);
          localStorage.setItem('poe_wallet', addressResponse.address);
        } else if (addressResponse.error) {
          alert(`Freighter Error: ${addressResponse.error}`);
        }
      } else {
        alert('Freighter wallet not detected. Please install the extension and refresh.');
      }
    } catch (err: any) {
      console.error('Connection error:', err);
      alert(`Connection failed: ${err.message || 'Unknown error'}`);
    } finally {
      setConnecting(false);
    }
  };

  const disconnect = () => {
    setPublicKey(null);
    localStorage.removeItem('poe_wallet');
  };

  return (
    <StellarContext.Provider value={{ publicKey, connecting, connect, disconnect, network }}>
      {children}
    </StellarContext.Provider>
  );
};

export const useStellar = () => {
  const context = useContext(StellarContext);
  if (!context) throw new Error('useStellar must be used within StellarProvider');
  return context;
};

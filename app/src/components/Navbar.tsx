import React from 'react';
import { useStellar } from '../context/StellarContext';

export const Navbar: React.FC = () => {
  const { publicKey, connect, disconnect, connecting } = useStellar();

  return (
    <nav className="navbar glass">
      <div className="logo">
        <h1 className="premium-gradient" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
          Proof Of Effort
        </h1>
      </div>
      
      <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {publicKey ? (
          <>
            <button 
              className="card" 
              style={{ padding: '0.4rem 0.8rem', borderColor: 'var(--success)', color: 'var(--success)', fontSize: '0.75rem' }}
              onClick={async () => {
                alert('Requesting test XLM from Friendbot...');
                await fetch(`https://friendbot.stellar.org?addr=${publicKey}`);
                alert('Funded! Refresh your wallet balance.');
              }}
            >
              Get Test XLM
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--secondary)', fontFamily: 'monospace' }}>
                {publicKey.slice(0, 6)}...{publicKey.slice(-4)}
              </span>
              <button className="card" style={{ padding: '0.4rem 0.8rem', background: 'transparent' }} onClick={disconnect}>
                Disconnect
              </button>
            </div>
          </>
        ) : (

          <button 
            className="btn-primary" 
            onClick={connect} 
            disabled={connecting}
          >
            {connecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        )}
      </div>
    </nav>
  );
};

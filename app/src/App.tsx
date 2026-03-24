import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ChallengeForm } from './components/ChallengeForm';
import { ChallengeList } from './components/ChallengeList';
import { ValidatorDashboard } from './components/ValidatorDashboard';
import { useStellar } from './context/StellarContext';

function App() {
  const { publicKey } = useStellar();
  const [activeTab, setActiveTab] = useState<'creator' | 'validator'>('creator');

  return (
    <div className="app-container">
      <Navbar />

      <main className="container">
        {!publicKey ? (
          <div className="card glass" style={{ textAlign: 'center', padding: '5rem 2rem', marginTop: '4rem', border: '2px solid var(--primary)' }}>
            <div className="rush-badge" style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '0.5rem 1rem', background: 'var(--primary)', borderRadius: '999px', fontWeight: 'bold', fontSize: '0.8rem', color: 'black' }}>
               LIVE STAKING RUSH
            </div>
            <h1 style={{ fontSize: '4rem', marginBottom: '1rem', letterSpacing: '-0.02em' }} className="premium-gradient">Smart Contract Rush</h1>
            <p style={{ color: 'var(--secondary)', marginBottom: '2.5rem', fontSize: '1.4rem', fontWeight: 500 }}>
              The high-stakes competition for Stellar developers. <br/>Stake tokens, beat the clock, and claim your victory.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
               <div style={{ padding: '1rem', background: 'var(--card)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>$50,000+</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Active Prize Pools</div>
               </div>
               <div style={{ padding: '1rem', background: 'var(--card)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>24/7</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Live Challenges</div>
               </div>
            </div>
            <p style={{ fontSize: '1.1rem', color: 'var(--accent)', marginTop: '2.5rem', fontWeight: 600 }}>Connect Freighter Wallet to Enter the Rush</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', justifyContent: 'center' }}>
              <button
                className={activeTab === 'creator' ? 'btn-primary' : 'card'}
                onClick={() => setActiveTab('creator')}
                style={{ flex: 1, maxWidth: '240px', fontSize: '1.1rem', padding: '1rem' }}
              >
                Launch a Rush
              </button>
              <button
                className={activeTab === 'validator' ? 'btn-primary' : 'card'}
                onClick={() => setActiveTab('validator')}
                style={{ flex: 1, maxWidth: '240px', fontSize: '1.1rem', padding: '1rem' }}
              >
                Resolve Rushes
              </button>
            </div>

            {activeTab === 'creator' ? (
              <>
                <ChallengeForm />
                <div style={{ height: '3rem' }}></div>
                <ChallengeList />
              </>
            ) : (
              <ValidatorDashboard />
            )}
          </>
        )}
      </main>

      <footer style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--secondary)', fontSize: '0.9rem', borderTop: '1px solid var(--card-border)' }}>
        Built on Stellar Soroban • &copy; 2026 Smart Contract Rush Protocol
      </footer>
    </div>
  );
}

export default App;

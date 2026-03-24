import { useState } from 'react';
import { useStellar } from '../context/StellarContext';
import { useChallenges } from '../context/ChallengeContext';

export const ChallengeList = () => {
    const { publicKey } = useStellar();
    const { challenges, submitProofForChallenge } = useChallenges();
    const [proofInputs, setProofInputs] = useState<Record<number, string>>({});

    const myChallenges = challenges.filter(c => c.creator === publicKey);

    const handleSubmitProof = (id: number) => {
        const proof = proofInputs[id];
        if (!proof) return alert('Please enter your proof text or hash.');
        submitProofForChallenge(id, proof);
        setProofInputs(prev => ({ ...prev, [id]: '' }));
        alert('✅ Proof submitted! Waiting for validator review.');
    };

    if (!publicKey) return null;

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 className="premium-gradient" style={{ margin: 0 }}>My Active Rushes</h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>
                    Track your submissions and winnings
                </div>
            </div>

            {myChallenges.length === 0 ? (
                <div className="card glass" style={{ textAlign: 'center', padding: '4rem', color: 'var(--secondary)', border: '1px dashed var(--card-border)' }}>
                    <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>No active rushes found.</p>
                    <p style={{ fontSize: '0.9rem' }}>Deploy a rush or join an existing one to get started.</p>
                </div>
            ) : (
                <div className="grid">
                    {myChallenges.map((challenge) => (
                        <div key={challenge.id} className="card glass" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: `4px solid ${
                            challenge.status === 'Won' ? 'var(--success)' :
                            challenge.status === 'Open' ? 'var(--primary)' :
                            challenge.status === 'Rejected' ? 'var(--error)' :
                            'var(--warning)'
                        }` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <span className="status-badge" style={{
                                    background: challenge.status === 'Open' ? 'rgba(249, 115, 22, 0.2)' :
                                               challenge.status === 'Won' ? 'rgba(34, 197, 94, 0.2)' :
                                               challenge.status === 'Rejected' ? 'rgba(220, 38, 38, 0.2)' :
                                               'rgba(250, 204, 21, 0.2)',
                                    color: challenge.status === 'Open' ? 'var(--primary)' :
                                           challenge.status === 'Won' ? 'var(--success)' :
                                           challenge.status === 'Rejected' ? 'var(--error)' :
                                           'var(--warning)'
                                }}>
                                    {challenge.status === 'Approved' || challenge.status === 'Won' ? 'WON' : 
                                     challenge.status === 'Expired' ? 'EXPIRED' : challenge.status.toUpperCase()}
                                </span>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '0.65rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Prize Pool</div>
                                    <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.25rem' }}>{challenge.amount} XLM</div>
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.3rem', lineHeight: '1.4' }}>{challenge.description}</h3>

                            <div style={{ fontSize: '0.8rem', color: 'var(--secondary)', marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }}></div>
                                Arbiter: <span style={{ fontFamily: 'monospace' }}>{challenge.validator.slice(0, 8)}...{challenge.validator.slice(-4)}</span>
                            </div>

                            {challenge.status === 'Open' && (
                                <div style={{ marginTop: '0.5rem' }}>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>Submit Proof of Completion</div>
                                    <input
                                        type="text"
                                        placeholder="URL, Repo, or Proof Hash..."
                                        value={proofInputs[challenge.id] || ''}
                                        onChange={(e) => setProofInputs(prev => ({ ...prev, [challenge.id]: e.target.value }))}
                                        className="glass"
                                        style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--card-border)', color: 'white', marginBottom: '0.75rem', fontSize: '0.9rem' }}
                                    />
                                    <button
                                        className="btn-primary"
                                        style={{ width: '100%', fontSize: '1rem', fontWeight: 600 }}
                                        onClick={() => handleSubmitProof(challenge.id)}
                                    >
                                        CLAIM VICTORY
                                    </button>
                                </div>
                            )}

                            {challenge.status === 'Submitted' && challenge.proof && (
                                <div style={{ marginTop: '0.5rem', padding: '1rem', background: 'rgba(250, 204, 21, 0.05)', borderRadius: '10px', border: '1px solid rgba(250, 204, 21, 0.2)' }}>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--warning)', fontWeight: 600, marginBottom: '0.25rem' }}>PENDING ARBITRATION</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--foreground)', wordBreak: 'break-all' }}>{challenge.proof}</div>
                                </div>
                            )}

                            {(challenge.status === 'Approved' || challenge.status === 'Won') && (
                                <div style={{ marginTop: '0.5rem', padding: '1rem', background: 'rgba(34, 197, 94, 0.05)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--success)' }}>
                                    <span style={{ fontSize: '1.5rem' }}>🏆</span>
                                    <div>
                                        <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>RUSH WON!</div>
                                        <div style={{ fontSize: '0.8rem' }}>Prize pool has been unlocked.</div>
                                    </div>
                                </div>
                            )}

                            {challenge.status === 'Rejected' && (
                                <div style={{ marginTop: '0.5rem', padding: '1rem', background: 'rgba(220, 38, 38, 0.05)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--error)' }}>
                                    <span style={{ fontSize: '1.5rem' }}>💀</span>
                                    <div>
                                        <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>RUSH FAILED</div>
                                        <div style={{ fontSize: '0.8rem' }}>Evidence rejected by arbiter.</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

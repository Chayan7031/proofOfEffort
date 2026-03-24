import { useStellar } from '../context/StellarContext';
import { useChallenges } from '../context/ChallengeContext';

export const ValidatorDashboard = () => {
    const { publicKey } = useStellar();
    const { challenges, verifyChallenge } = useChallenges();

    // Show challenges where this user is the assigned validator
    const myValidatorChallenges = challenges.filter(c => c.validator === publicKey);
    const pendingReview = myValidatorChallenges.filter(c => c.status === 'Submitted');
    const awaitingProof = myValidatorChallenges.filter(c => c.status === 'Open');
    const reviewed = myValidatorChallenges.filter(c => c.status === 'Approved' || c.status === 'Rejected');

    if (!publicKey) return null;

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
                <div>
                   <h2 className="premium-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.25rem' }}>Arbiter Hub</h2>
                   <p style={{ color: 'var(--secondary)', fontSize: '1rem' }}>
                       Reviewing {myValidatorChallenges.length} rush missions under your authority
                   </p>
                </div>
                <div className="card" style={{ padding: '0.75rem 1.5rem', background: 'rgba(251, 191, 36, 0.1)', borderColor: 'var(--accent)' }}>
                   <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', textTransform: 'uppercase', marginRight: '0.5rem' }}>Status:</span>
                   <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>CERTIFIED ARBITER</span>
                </div>
            </div>

            {/* Pending Review Section */}
            <div style={{ marginBottom: '3rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--warning)', boxShadow: '0 0 10px var(--warning)' }}></div>
                    <h3 style={{ color: 'var(--warning)', fontSize: '1.5rem', margin: 0 }}>
                        High-Priority Reviews ({pendingReview.length})
                    </h3>
                </div>

                {pendingReview.length === 0 ? (
                    <div className="card glass" style={{ textAlign: 'center', padding: '4rem', color: 'var(--secondary)', border: '1px dashed var(--card-border)' }}>
                        <p style={{ fontSize: '1.1rem' }}>Zero pending proofs. Systems nominal.</p>
                    </div>
                ) : (
                    <div className="grid">
                        {pendingReview.map((challenge) => (
                            <div key={challenge.id} className="card glass" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid var(--warning)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className="status-badge" style={{ background: 'rgba(250, 204, 21, 0.2)', color: 'var(--warning)' }}>
                                        ACTION REQUIRED
                                    </span>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.6rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Bounty</div>
                                        <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>{challenge.amount} XLM</div>
                                    </div>
                                </div>

                                <h3 style={{ fontSize: '1.2rem' }}>{challenge.description}</h3>

                                <div style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>
                                    Submitter: <span style={{ fontFamily: 'monospace' }}>{challenge.creator.slice(0, 8)}...{challenge.creator.slice(-4)}</span>
                                </div>

                                {challenge.proof && (
                                    <div style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.05)', borderRadius: '10px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--accent)', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase' }}>Submission Evidence</div>
                                        <div style={{ fontSize: '0.95rem', wordBreak: 'break-all', color: 'var(--foreground)' }}>{challenge.proof}</div>
                                    </div>
                                )}

                                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                                    <button
                                        onClick={() => { verifyChallenge(challenge.id, true); }}
                                        style={{
                                            flex: 1, padding: '0.85rem', borderRadius: '10px', fontWeight: 'bold',
                                            background: 'var(--success)', color: 'black',
                                            cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem'
                                        }}
                                    >
                                        APPROVE WIN
                                    </button>
                                    <button
                                        onClick={() => { verifyChallenge(challenge.id, false); }}
                                        style={{
                                            flex: 1, padding: '0.85rem', borderRadius: '10px', fontWeight: 'bold',
                                            background: 'transparent', color: 'var(--error)',
                                            border: '2px solid var(--error)', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem'
                                        }}
                                    >
                                        REJECT
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Awaiting Proof Section */}
            {awaitingProof.length > 0 && (
                <div style={{ marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                        <h3 style={{ color: 'var(--primary)', fontSize: '1.3rem', margin: 0 }}>
                            Active Missions - Awaiting Evidence ({awaitingProof.length})
                        </h3>
                    </div>
                    <div className="grid">
                        {awaitingProof.map((challenge) => (
                            <div key={challenge.id} className="card glass" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', opacity: 0.9 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className="status-badge" style={{ background: 'rgba(249, 115, 22, 0.1)', color: 'var(--primary)', fontSize: '0.7rem' }}>
                                        STAKED
                                    </span>
                                    <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1rem' }}>{challenge.amount} XLM</span>
                                </div>
                                <h3 style={{ fontSize: '1.1rem' }}>{challenge.description}</h3>
                                <div style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>
                                    Creator: <span style={{ fontFamily: 'monospace' }}>{challenge.creator.slice(0, 8)}...{challenge.creator.slice(-4)}</span>
                                </div>
                                <div style={{ padding: '0.75rem', background: 'rgba(249, 115, 22, 0.05)', borderRadius: '10px', fontSize: '0.85rem', color: 'var(--secondary)', textAlign: 'center' }}>
                                    No evidence submitted yet
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* History Section */}
            {reviewed.length > 0 && (
                <div style={{ marginTop: '4rem' }}>
                    <h3 style={{ color: 'var(--secondary)', marginBottom: '1.5rem', fontSize: '1.2rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--card-border)' }}>
                        Resolved Rushes ({reviewed.length})
                    </h3>
                    <div className="grid">
                        {reviewed.map((challenge) => (
                            <div key={challenge.id} className="card glass" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', opacity: 0.7 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className="status-badge" style={{
                                        background: challenge.status === 'Approved' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(220, 38, 38, 0.1)',
                                        color: challenge.status === 'Approved' ? 'var(--success)' : 'var(--error)',
                                        fontSize: '0.7rem'
                                    }}>
                                        {challenge.status === 'Approved' ? 'RESOLVED-WIN' : 'RESOLVED-REJECTED'}
                                    </span>
                                    <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '0.9rem' }}>{challenge.amount} XLM</span>
                                </div>
                                <h3 style={{ fontSize: '0.95rem' }}>{challenge.description}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {myValidatorChallenges.length === 0 && (
                <div className="card glass" style={{ textAlign: 'center', padding: '5rem', color: 'var(--secondary)', marginTop: '2rem' }}>
                    <p style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Arbiter credentials verified.</p>
                    <p style={{ fontSize: '1rem' }}>Launch your first rush or wait for mission assignments.</p>
                </div>
            )}
        </div>
    );
};

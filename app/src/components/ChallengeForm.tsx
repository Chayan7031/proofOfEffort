import { useState } from 'react';
import { useStellar } from '../context/StellarContext';
import { useChallenges } from '../context/ChallengeContext';
import { createRush } from '../utils/soroban';

export const ChallengeForm = () => {
    const { publicKey } = useStellar();
    const { addChallenge } = useChallenges();
    const [desc, setDesc] = useState('');
    const [amount, setAmount] = useState('');
    const [validator, setValidator] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const TOKEN_ADDRESS = "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!publicKey) return;

        setSubmitting(true);
        try {
            const res = await createRush(
                publicKey,
                desc,
                validator,
                Number(amount),
                TOKEN_ADDRESS
            );
            console.log('Challenge Created on-chain:', res);

            // Track locally so it shows in the dashboard immediately
            addChallenge({
                description: desc,
                amount: Number(amount),
                creator: publicKey,
                validator: validator,
                tokenAddress: TOKEN_ADDRESS,
                txHash: res?.hash,
            });

            alert('🚀 Rush initiated! Your stake is locked and the challenge is live.');
            setDesc('');
            setAmount('');
            setValidator('');
        } catch (err: any) {
            console.error('Error creating challenge:', err);
            alert(`Failed to create challenge: ${err.message}`);
        } finally {
            setSubmitting(false);
        }
    };

    if (!publicKey) return null;

    return (
        <div className="card glass" style={{ maxWidth: '600px', margin: '2rem auto', border: '1px solid var(--primary)' }}>
            <h2 className="premium-gradient" style={{ marginBottom: '1.5rem', fontSize: '2rem' }}>Deploy a New Rush</h2>
            <p style={{ color: 'var(--secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Define the challenge, set the stake, and attract top developers to compete.
            </p>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="form-group">
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--secondary)', fontSize: '0.875rem' }}>
                        Mission Description
                    </label>
                    <input
                        type="text"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        placeholder="e.g. Optimized Sorting Algorithm in Rust"
                        className="glass"
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--card-border)', color: 'white', fontSize: '1rem' }}
                        required
                    />
                </div>

                <div className="form-group">
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--secondary)', fontSize: '0.875rem' }}>
                        Rush Prize Pool (XLM)
                    </label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="100.0"
                        className="glass"
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--card-border)', color: 'white', fontSize: '1rem' }}
                        required
                    />
                </div>

                <div className="form-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <label style={{ color: 'var(--secondary)', fontSize: '0.875rem' }}>
                            Designated Arbiter (Validator)
                        </label>
                        <button
                            type="button"
                            onClick={() => setValidator(publicKey)}
                            style={{ background: 'transparent', color: 'var(--accent)', fontSize: '0.75rem', textDecoration: 'underline', padding: 0 }}
                        >
                            Use My Address
                        </button>
                    </div>
                    <input
                        type="text"
                        value={validator}
                        onChange={(e) => setValidator(e.target.value)}
                        placeholder="Public Key of the Arbiter"
                        className="glass"
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--card-border)', color: 'white', fontFamily: 'monospace', fontSize: '0.9rem' }}
                        required
                    />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold' }} disabled={submitting}>
                    {submitting ? 'Initiating Rush...' : 'Lock Stake & Launch Rush'}
                </button>
            </form>
        </div>
    );
};

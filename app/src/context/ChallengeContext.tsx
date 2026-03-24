import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { submitProof, resolveRush } from '../utils/soroban';
import { useStellar } from './StellarContext';

export type ChallengeStatus = 'Open' | 'Submitted' | 'Approved' | 'Rejected' | 'Won' | 'Expired';

export interface Challenge {
  id: number;
  description: string;
  amount: number;
  status: ChallengeStatus;
  creator: string;
  validator: string;
  tokenAddress: string;
  proof?: string;
  txHash?: string;
}

interface ChallengeContextType {
  challenges: Challenge[];
  addChallenge: (c: Omit<Challenge, 'id' | 'status'>) => void;
  submitProofForChallenge: (id: number, proof: string) => void;
  verifyChallenge: (id: number, approved: boolean) => void;
}

const STORAGE_KEY = 'rush_missions';
const ID_KEY = 'rush_next_id';

function loadChallenges(): Challenge[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_e) {
    return [];
  }
}

function loadNextId(): number {
  try {
    const raw = localStorage.getItem(ID_KEY);
    return raw ? Number(raw) : 1;
  } catch (_e) {
    return 1;
  }
}

const ChallengeContext = createContext<ChallengeContextType | undefined>(undefined);

export const ChallengeProvider = ({ children }: { children: ReactNode }) => {
  const [challenges, setChallenges] = useState<Challenge[]>(loadChallenges);
  const [nextId, setNextId] = useState<number>(loadNextId);

  // Persist to localStorage whenever challenges change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem(ID_KEY, String(nextId));
  }, [nextId]);

  const addChallenge = (c: Omit<Challenge, 'id' | 'status'>) => {
    const newChallenge: Challenge = { ...c, id: nextId, status: 'Open' };
    setChallenges(prev => [...prev, newChallenge]);
    setNextId(prev => prev + 1);
  };

  const { publicKey } = useStellar();

  const submitProofForChallenge = async (id: number, proof: string) => {
    if (!publicKey) return;
    try {
      await submitProof(publicKey, id, proof);
      setChallenges(prev =>
        prev.map(c =>
          c.id === id ? { ...c, status: 'Submitted' as ChallengeStatus, proof } : c
        )
      );
    } catch (err) {
      console.error('Failed to submit proof on-chain:', err);
    }
  };

  const verifyChallenge = async (id: number, approved: boolean) => {
    if (!publicKey) return;
    try {
      await resolveRush(publicKey, id, approved);
      setChallenges(prev =>
        prev.map(c =>
          c.id === id
            ? { ...c, status: (approved ? 'Won' : 'Rejected') as ChallengeStatus }
            : c
        )
      );
    } catch (err) {
      console.error('Failed to resolve rush on-chain:', err);
    }
  };

  return (
    <ChallengeContext.Provider value={{ challenges, addChallenge, submitProofForChallenge, verifyChallenge }}>
      {children}
    </ChallengeContext.Provider>
  );
};

export const useChallenges = () => {
  const ctx = useContext(ChallengeContext);
  if (!ctx) throw new Error('useChallenges must be used within ChallengeProvider');
  return ctx;
};

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { StellarProvider } from './context/StellarContext';
import { ChallengeProvider } from './context/ChallengeContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StellarProvider>
      <ChallengeProvider>
        <App />
      </ChallengeProvider>
    </StellarProvider>
  </React.StrictMode>
);

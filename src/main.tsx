import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

const rootEl = document.getElementById('root');

// Reveal-on-scroll is opt-in: content stays visible unless a working
// IntersectionObserver is confirmed (set in JS so CSP stays strict).
if ('IntersectionObserver' in window) {
  document.documentElement.dataset.reveal = 'on';
}

if (!rootEl) {
  throw new Error('Root element #root was not found in index.html');
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

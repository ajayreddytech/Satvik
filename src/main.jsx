import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const root = createRoot(document.getElementById('root'));
const configured = Boolean(import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_PROJECT_ID);

if (configured) {
  // Load Firebase only when it is configured, so a missing .env shows a helpful screen instead of a crash.
  import('./App.jsx').then(({ default: App }) => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
} else {
  import('./SetupNeeded.jsx').then(({ default: SetupNeeded }) => {
    root.render(
      <StrictMode>
        <SetupNeeded />
      </StrictMode>,
    );
  });
}

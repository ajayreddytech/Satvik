import { useState } from 'react';
import { useAuth } from '../lib/AuthContext.jsx';
import { signOutUser, deleteAllResults } from '../lib/firebase.js';

export default function AccountPage() {
  const { user } = useAuth();
  const initial = (user?.displayName || user?.email || '?').charAt(0).toUpperCase();
  const [confirming, setConfirming] = useState(false);
  const [resetState, setResetState] = useState('idle'); // idle | resetting | done | error

  async function resetScores() {
    setResetState('resetting');
    try {
      await deleteAllResults(user.uid);
      setResetState('done');
    } catch {
      setResetState('error');
    }
    setConfirming(false);
  }

  return (
    <section className="page">
      <div>
        <p className="eyebrow">Account</p>
        <h2>Your account</h2>
      </div>

      <div className="glass panel account-card">
        <div className="account-id">
          <div className="account-avatar">
            {user?.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : initial}
          </div>
          <div>
            <h2>{user?.displayName || 'Signed in'}</h2>
            <p className="muted small">{user?.email}</p>
          </div>
        </div>
        <button type="button" className="btn btn-ghost" onClick={() => signOutUser()}>
          Sign out
        </button>
      </div>

      <div className="glass panel account-card">
        <div>
          <h3>Reset scores</h3>
          <p className="muted small">
            Erases every test result saved to your account, on all devices. Your account stays, and you can start again.
            This cannot be undone.
          </p>
        </div>

        {!confirming ? (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setResetState('idle');
              setConfirming(true);
            }}
            disabled={resetState === 'resetting'}
          >
            Reset all scores
          </button>
        ) : (
          <div className="row">
            <button type="button" className="btn btn-danger" onClick={resetScores}>
              Yes, erase all scores
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>
              Cancel
            </button>
          </div>
        )}

        {resetState === 'resetting' && <p className="save-state small">Erasing your scores…</p>}
        {resetState === 'done' && <p className="save-state saved">All scores have been erased.</p>}
        {resetState === 'error' && <p className="save-state error">Could not erase scores. Check your connection and try again.</p>}
      </div>
    </section>
  );
}

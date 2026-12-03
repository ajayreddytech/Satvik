export default function SetupNeeded() {
  return (
    <div className="signin">
      <div className="signin-card glass">
        <img className="brand-logo brand-logo-lg" src="/logo/logo-circle.png" alt="Sātvik logo" />
        <h1 className="signin-title">Sātvik</h1>
        <p className="signin-sub">Firebase is not configured yet. Add your web app keys and restart the app.</p>
        <ol className="setup-steps">
          <li>Copy <code>.env.example</code> to <code>.env</code>.</li>
          <li>Fill in the <code>VITE_FIREBASE_*</code> values from the Firebase console.</li>
          <li>Run <code>npm run dev</code> and reload.</li>
        </ol>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { AuthProvider, useAuth } from './lib/AuthContext.jsx';
import SignIn from './pages/SignIn.jsx';
import Nav from './components/Nav.jsx';
import TestsPage from './pages/TestsPage.jsx';
import ScoresPage from './pages/ScoresPage.jsx';
import HabitsPage from './pages/HabitsPage.jsx';
import AccountPage from './pages/AccountPage.jsx';
import Sparkles from './components/Sparkles.jsx';

function Shell() {
  const { user, loading } = useAuth();
  const [section, setSection] = useState('tests');

  if (loading) {
    return (
      <div className="splash">
        <img className="brand-logo brand-logo-lg" src="/logo/logo-circle.png" alt="Sātvik logo" />
        <div className="splash-mark">Sātvik</div>
      </div>
    );
  }

  if (!user) return <SignIn />;

  return (
    <div className="app">
      <Nav current={section} onChange={setSection} />
      <header className="topbar">
        <img className="brand-logo" src="/logo/logo-circle.png" alt="" aria-hidden="true" />
        <span className="nav-mark">Sātvik</span>
      </header>
      <main className="content" key={section}>
        {section === 'tests' && <TestsPage />}
        {section === 'scores' && <ScoresPage />}
        {section === 'habits' && <HabitsPage />}
        {section === 'account' && <AccountPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <div className="bg" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
        <Sparkles />
      </div>
      <Shell />
    </AuthProvider>
  );
}

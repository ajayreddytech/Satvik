import { useState } from 'react';
import { AuthProvider, useAuth } from './lib/AuthContext.jsx';
import SignIn from './pages/SignIn.jsx';
import Nav from './components/Nav.jsx';
import TestsPage from './pages/TestsPage.jsx';
import ScoresPage from './pages/ScoresPage.jsx';
import HabitsPage from './pages/HabitsPage.jsx';
import AccountPage from './pages/AccountPage.jsx';

function Shell() {
  const { user, loading } = useAuth();
  const [section, setSection] = useState('tests');

  if (loading) {
    return (
      <div className="splash">
        <div className="splash-mark">Sātvik</div>
      </div>
    );
  }

  if (!user) return <SignIn />;

  return (
    <div className="app">
      <Nav current={section} onChange={setSection} />
      <header className="topbar">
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
        <span className="orb orb-a" />
        <span className="orb orb-b" />
      </div>
      <Shell />
    </AuthProvider>
  );
}

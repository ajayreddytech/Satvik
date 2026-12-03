import { Icon } from './Icons.jsx';
import { signOutUser } from '../lib/firebase.js';
import { useAuth } from '../lib/AuthContext.jsx';

const ITEMS = [
  { id: 'tests', label: 'Tests', icon: 'tests' },
  { id: 'scores', label: 'Scores', icon: 'chart' },
  { id: 'habits', label: 'Sattvic Habits', icon: 'book' },
];

export default function Nav({ current, onChange }) {
  const { user } = useAuth();
  const initial = (user?.displayName || user?.email || '?').charAt(0).toUpperCase();

  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-brand">
        <span className="nav-mark">Sātvik</span>
      </div>

      <ul className="nav-items">
        {ITEMS.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={`nav-item ${current === item.id ? 'active' : ''}`}
              onClick={() => onChange(item.id)}
              aria-current={current === item.id ? 'page' : undefined}
            >
              <Icon name={item.icon} size={22} />
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="nav-foot">
        <div className="nav-avatar" title={user?.email || ''}>
          {user?.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : initial}
        </div>
        <button type="button" className="nav-item nav-signout" onClick={() => signOutUser()} aria-label="Sign out">
          <Icon name="logout" size={20} />
          <span>Sign out</span>
        </button>
      </div>
    </nav>
  );
}

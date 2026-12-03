import { Icon } from './Icons.jsx';

const ITEMS = [
  { id: 'tests', label: 'Tests', icon: 'stethoscope' },
  { id: 'scores', label: 'Scores', icon: 'gauge' },
  { id: 'habits', label: 'Sātvik Habits', icon: 'compass' },
  { id: 'account', label: 'Account', icon: 'circle-user' },
];

export default function Nav({ current, onChange }) {
  return (
    <nav className="nav" aria-label="Main">
      <ul className="nav-items">
        {ITEMS.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={`nav-item ${current === item.id ? 'active' : ''}`}
              onClick={() => onChange(item.id)}
              aria-current={current === item.id ? 'page' : undefined}
              aria-label={item.label}
              title={item.label}
            >
              <Icon name={item.icon} size={22} />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import { useState } from 'react';
import { TESTS, TEST_ORDER, TEST_HABIT, habitIcon } from '../data/tests.js';
import { Icon } from '../components/Icons.jsx';
import TestRunner from '../components/TestRunner.jsx';

// Each test card shows its own icon from the book.
const CARD_ICON_HABIT = { health: TEST_HABIT.health, sleep: TEST_HABIT.sleep, purpose: TEST_HABIT.purpose };
const CARD_TONE = { health: 'mint', sleep: 'lavender', purpose: 'peach' };

export default function TestsPage() {
  const [selected, setSelected] = useState(null);

  if (selected) {
    return <TestRunner testId={selected} onExit={() => setSelected(null)} />;
  }

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">Self-assessments</p>
      </header>

      <div className="test-grid">
        {TEST_ORDER.map((id) => {
          const t = TESTS[id];
          return (
            <button
              key={id}
              type="button"
              className={`test-card glass tone-${CARD_TONE[id]}`}
              onClick={() => setSelected(id)}
            >
              <img className="test-card-img" src={habitIcon(CARD_ICON_HABIT[id])} alt="" aria-hidden="true" />
              <h3>{t.title}</h3>
              <p className="muted">{t.tagline}</p>
              <div className="test-card-meta">
                <span>{t.questions.length} questions</span>
                <span>Max score {t.maxScore}</span>
              </div>
              <span className="test-card-cta">
                Start <Icon name="back" size={16} className="flip" />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

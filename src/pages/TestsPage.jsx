import { useState } from 'react';
import { TESTS, TEST_ORDER } from '../data/tests.js';
import { Icon } from '../components/Icons.jsx';
import TestRunner from '../components/TestRunner.jsx';

const CARD_ICON = { health: 'heart', sleep: 'moon', purpose: 'compass' };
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
        <h2>Choose a test</h2>
        <p className="muted">Answer one question at a time. Your score is saved to your account.</p>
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
              <div className="test-card-icon">
                <Icon name={CARD_ICON[id]} size={30} />
              </div>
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

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { TESTS } from '../data/tests.js';
import { monthLabel } from '../lib/results.js';
import LineChart from './LineChart.jsx';
import { Icon } from './Icons.jsx';

// Months since year 0, so each chart spaces its points by real time (same as the Scores chart).
function monthIndex(iso) {
  const d = new Date(iso);
  return d.getFullYear() * 12 + d.getMonth();
}

// Build the charts for a test. Each chart plots one value per saved result, over time.
function buildItems(testId, rows) {
  const test = TESTS[testId];
  const point = (r, value) => ({ label: monthLabel(r.takenAt), value, t: monthIndex(r.takenAt) });

  if (testId === 'purpose') {
    // Purpose: two charts only. A Count = how many A answers, B Count = how many B answers, per test taken.
    return {
      maxY: test.questions.length,
      caption: 'Number of answers per test (out of 6)',
      items: [
        {
          title: 'A Count',
          text: 'How many times you chose option A in each test',
          points: rows.map((r) => point(r, (r.answers || []).filter((x) => x === 'a').length)),
        },
        {
          title: 'B Count',
          text: 'How many times you chose option B in each test',
          points: rows.map((r) => point(r, (r.answers || []).filter((x) => x === 'b').length)),
        },
      ],
    };
  }

  // Scale tests: one chart per statement, scored 0–4.
  return {
    maxY: 4,
    caption: 'Score per question (0–4)',
    items: test.questions.map((q, i) => ({
      title: `Question ${i + 1} Of ${test.questions.length}`,
      text: q.text,
      points: rows.map((r) => point(r, r.answers?.[i] ?? 0)),
    })),
  };
}

export default function ItemDetail({ testId, rows, onClose }) {
  const test = TESTS[testId];
  const { items, maxY, caption } = buildItems(testId, rows);
  const total = items.length;
  const [mode, setMode] = useState('one'); // one | all
  const [index, setIndex] = useState(0);

  // Esc closes the dialog.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function renderCard(item, key) {
    return (
      <div className="item-card" key={key}>
        <p className="item-num">{item.title}</p>
        <p className="item-text">{item.text}</p>
        <LineChart points={item.points} maxY={maxY} color="#6affb4" />
      </div>
    );
  }

  // Rendered into <body> so the fixed overlay centres on the screen, not on the animated page section.
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal glass" role="dialog" aria-modal="true" aria-label={`${test.title} Question Details`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <p className="eyebrow">{test.title}</p>
            <h3>Question Details</h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <Icon name="back" size={18} />
          </button>
        </div>

        <div className="modal-tools">
          <div className="seg" role="group" aria-label="View">
            <button type="button" className={mode === 'one' ? 'on' : ''} onClick={() => setMode('one')}>
              One At A Time
            </button>
            <button type="button" className={mode === 'all' ? 'on' : ''} onClick={() => setMode('all')}>
              All At A Glance
            </button>
          </div>
          <p className="muted small">{caption} · X-Axis: Month / Year</p>
        </div>

        {mode === 'one' ? (
          <>
            {renderCard(items[index], index)}
            <div className="modal-nav">
              <button type="button" className="btn btn-ghost" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
                Previous
              </button>
              <span className="muted small">
                {index + 1} / {total}
              </span>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
                disabled={index === total - 1}
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <div className="item-grid">{items.map((item, i) => renderCard(item, i))}</div>
        )}
      </div>
    </div>,
    document.body,
  );
}

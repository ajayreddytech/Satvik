import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { TESTS, HABITS } from '../data/tests.js';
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
    const n = test.questions.length;
    return {
      maxY: n,
      caption: `Number of answers per test (out of ${n})`,
      // Totals: how many A answers and how many B answers per test.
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
      // The statements in each bucket, one per question (no charts).
      options: test.questions.map((q, i) => ({ title: `Question ${i + 1} Of ${n}`, a: q.a, b: q.b })),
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
  const { items, maxY, caption, options } = buildItems(testId, rows);
  const total = items.length;
  const [mode, setMode] = useState('one'); // one | all | questions | categories | a | b (a and b: Purpose only)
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
        <LineChart points={item.points} maxY={item.maxY ?? maxY} color="#6affb4" />
      </div>
    );
  }

  // Purpose only: list the A or B statement of every question (no charts).
  function renderOptionList(side) {
    return (
      <div className="item-grid">
        {options.map((o, i) => (
          <div className="item-card" key={i}>
            <p className="item-num">{o.title}</p>
            <p className="item-text">{o[side]}</p>
          </div>
        ))}
      </div>
    );
  }

  // Scale tests: average of every saved result per statement, split into least, middle and best.
  function renderImprove() {
    const n = test.questions.length;
    const averaged = test.questions
      .map((q, i) => {
        const sum = rows.reduce((s, r) => s + (r.answers?.[i] ?? 0), 0);
        return { q, i, avg: sum / rows.length };
      })
      .sort((a, b) => a.avg - b.avg || a.i - b.i);
    // Buckets on the average (0–4). Each value falls in exactly one bucket:
    // least 0 to under 2, little better 2 to under 3, best 3 to 4.
    const least = averaged.filter((x) => x.avg < 2);
    const better = averaged.filter((x) => x.avg >= 2 && x.avg < 3);
    const best = averaged.filter((x) => x.avg >= 3).reverse();

    const group = (title, range, list, tone, showHint) => (
        <>
          <h4 className="improve-title">
            {title} <span className="improve-range">({range})</span>
          </h4>
          {list.length === 0 ? (
            <p className="muted small">Nothing here yet.</p>
          ) : (
          <div className="item-grid">
            {list.map(({ q, i, avg }) => (
              <div className={`zone-card tone-${tone}`} key={i}>
                <div className="zone-head">
                  <span>
                    Question {i + 1} Of {n}
                  </span>
                  <span>Average {avg.toFixed(2)} / 4</span>
                </div>
                <div className="zone-part">
                  <span className="zone-label">Question</span>
                  <p>{q.text}</p>
                </div>
                <div className="zone-part">
                  <span className="zone-label">Habit</span>
                  <p>
                    {HABITS[q.habit].no}. {HABITS[q.habit].name}
                  </p>
                </div>
                {showHint && (
                  <div className="zone-part">
                    <span className="zone-label">What to do</span>
                    <p>{q.hint}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          )}
        </>
      );

    return (
      <div className="improve">
        <h3 className="improve-main">Where to improve</h3>
        <p className="muted small improve-sub">
          Average of all {rows.length} {rows.length === 1 ? 'test' : 'tests'} you have taken
        </p>
        {group('Where you are least', '0 to 2', least, 'bad', true)}
        {group('Where you can do a little better', '2 to 3', better, 'mid', true)}
        {group('Where you are doing best', '3 to 4', best, 'good', false)}
      </div>
    );
  }

  // Categories: each band with its score range. Purpose also shows the A and B buckets.
  function renderCategories() {
    return (
      <div className="cat-view">
        <div className="table-wrap">
          <table className="cat-table">
            <thead>
              <tr>
                <th scope="col">{testId === 'purpose' ? 'B answers' : 'Score'}</th>
                <th scope="col">Category</th>
              </tr>
            </thead>
            <tbody>
              {test.bands.map((b) => (
                <tr key={b.label} className={`cat-row tone-${b.tone}`}>
                  <td>{b.min === b.max ? b.min : `${b.min}–${b.max}`}</td>
                  <td>{b.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {testId === 'purpose' ? (
          <>
            <p className="eyebrow">A-Bucket</p>
            {renderOptionList('a')}
            <p className="eyebrow">B-Bucket</p>
            {renderOptionList('b')}
          </>
        ) : (
          renderImprove()
        )}
      </div>
    );
  }

  const modes = [
    { id: 'one', label: 'One', full: 'One at a time' },
    { id: 'all', label: 'All', full: 'All at a glance' },
  ];
  if (!options) modes.push({ id: 'questions', label: 'Questions', full: 'All questions' });
  modes.push({ id: 'categories', label: 'Categories', full: 'Categories' });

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
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="modal-tools">
          <div className="seg" role="group" aria-label="View">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                title={m.full}
                aria-label={m.full}
                className={mode === m.id ? 'on' : ''}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="muted small">{caption} · X-Axis: MM/YY</p>
        </div>

        {mode === 'one' && (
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
        )}
        {mode === 'all' && <div className="item-grid">{items.map((item, i) => renderCard(item, i))}</div>}
        {mode === 'questions' && (
          <div className="item-grid">
            {items.map((item, i) => (
              <div className="item-card" key={i}>
                <p className="item-num">{item.title}</p>
                <p className="item-text">{item.text}</p>
              </div>
            ))}
          </div>
        )}
        {mode === 'categories' && renderCategories()}
      </div>
    </div>,
    document.body,
  );
}

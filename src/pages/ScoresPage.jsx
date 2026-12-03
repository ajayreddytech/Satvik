import { useEffect, useMemo, useState } from 'react';
import { TESTS, TEST_ORDER, bandFor } from '../data/tests.js';
import { loadResults } from '../lib/firebase.js';
import { useAuth } from '../lib/AuthContext.jsx';
import { monthLabel, monthLabelShort } from '../lib/results.js';
import LineChart from '../components/LineChart.jsx';
import ItemDetail from '../components/ItemDetail.jsx';

const TONE_COLOR = { health: '#6affb4', sleep: '#1fd27a', purpose: '#d8ff7a' };

// Months since year 0, so the chart can space points by real time.
function monthIndex(iso) {
  const d = new Date(iso);
  return d.getFullYear() * 12 + d.getMonth();
}

export default function ScoresPage() {
  const { user } = useAuth();
  const [results, setResults] = useState(null);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [detailTest, setDetailTest] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setError(false);
    loadResults(user.uid)
      .then((rows) => !cancelled && setResults(rows))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [user.uid, reloadKey]);

  const byTest = useMemo(() => {
    const map = { health: [], sleep: [], purpose: [] };
    (results || []).forEach((r) => map[r.test]?.push(r));
    return map;
  }, [results]);

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">Your progress</p>
        <h2>Scores</h2>
        <p className="muted">Every test you have taken, by month and year.</p>
      </header>

      {error && (
        <div className="glass panel">
          <p>Could not load your scores right now.</p>
          <button type="button" className="btn btn-ghost" onClick={() => setReloadKey((k) => k + 1)}>
            Try again
          </button>
        </div>
      )}

      {!error && results === null && <p className="muted">Loading your scores…</p>}

      {results !== null &&
        TEST_ORDER.map((id) => {
          const t = TESTS[id];
          const rows = byTest[id];
          const points = rows.map((r) => ({ label: monthLabel(r.takenAt), value: r.score, t: monthIndex(r.takenAt) }));
          return (
            <div key={id} className="glass panel score-panel">
              <div className="score-head">
                <h3>{t.title}</h3>
                <span className="muted small">
                  {rows.length} {rows.length === 1 ? 'result' : 'results'}
                </span>
                {rows.length > 0 && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDetailTest(id)}>
                    Question Details
                  </button>
                )}
              </div>

              {rows.length === 0 ? (
                <p className="muted">No results yet. Take this test from the Tests section.</p>
              ) : (
                <>
                  <div className="chart-wrap">
                    <LineChart points={points} maxY={t.maxScore} color={TONE_COLOR[id]} />
                    <p className="axis-caption muted small">
                      X-Axis: MM/YY · Y-Axis: Score (Max {t.maxScore})
                    </p>
                  </div>

                  <div className="table-wrap">
                    <table className="score-table">
                      <thead>
                        <tr>
                          <th scope="col">MM/YY</th>
                          <th scope="col">Score</th>
                          <th scope="col" className="cat-col">Category</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r) => (
                          <tr key={r.id}>
                            <td>{monthLabelShort(r.takenAt)}</td>
                            <td>
                              {r.score} <span className="muted small">/ {t.maxScore}</span>
                            </td>
                            <td className={`cat-col tone-${bandFor(id, r.score).tone}`}>{bandFor(id, r.score).label}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          );
        })}

      {detailTest && (
        <ItemDetail testId={detailTest} rows={byTest[detailTest]} onClose={() => setDetailTest(null)} />
      )}
    </section>
  );
}

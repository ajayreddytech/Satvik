import { useEffect, useMemo, useState } from 'react';
import { TESTS, HABITS, SCALE_LABELS, bandFor, weakestItems } from '../data/tests.js';
import { Icon, QUESTION_ICONS } from './Icons.jsx';
import { useAuth } from '../lib/AuthContext.jsx';
import { saveResult, loadResults } from '../lib/firebase.js';
import { buildResult, monthLabel, fullDate } from '../lib/results.js';

const SCALE_OPTIONS = [0, 1, 2, 3, 4];

export default function TestRunner({ testId, onExit }) {
  const test = TESTS[testId];
  const { user } = useAuth();
  const total = test.questions.length;
  const icons = QUESTION_ICONS[testId];

  const [phase, setPhase] = useState('intro'); // intro | question | result
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Array(total).fill(null));
  const [result, setResult] = useState(null);
  const [saveState, setSaveState] = useState('idle'); // idle | saving | saved | error
  const [history, setHistory] = useState([]);

  // Reset when switching to another test.
  useEffect(() => {
    setPhase('intro');
    setIndex(0);
    setAnswers(Array(total).fill(null));
    setResult(null);
    setSaveState('idle');
  }, [testId, total]);

  const answered = answers[index] !== null;
  const isLast = index === total - 1;
  const progress = phase === 'question' ? ((index + 1) / total) * 100 : 0;

  function choose(value) {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }

  function goNext() {
    if (!answered) return;
    if (isLast) {
      submit();
    } else {
      setIndex((i) => i + 1);
    }
  }

  function restart() {
    setIndex(0);
    setAnswers(Array(total).fill(null));
    setResult(null);
    setSaveState('idle');
    setHistory([]);
    setPhase('intro');
  }

  function goBack() {
    if (index === 0) {
      setPhase('intro');
    } else {
      setIndex((i) => i - 1);
    }
  }

  async function submit() {
    const built = buildResult(testId, answers);
    setResult(built);
    setPhase('result');
    setSaveState('saving');
    try {
      const id = await saveResult(user.uid, built);
      setResult((r) => ({ ...r, id }));
      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
    // Load history for "best so far". Falls back to the cached copy when offline.
    try {
      const all = await loadResults(user.uid);
      setHistory(all.filter((r) => r.test === testId));
    } catch {
      setHistory([]);
    }
  }

  // Best score so far, including the result just taken.
  const best = useMemo(() => {
    if (!result) return null;
    const pool = [...history.filter((h) => h.id !== result.id), result];
    return pool.reduce((top, r) => (r.score > top.score ? r : top), pool[0]);
  }, [history, result]);

  if (phase === 'intro') {
    return (
      <section className="page runner">
        <button type="button" className="back-link" onClick={onExit}>
          <Icon name="back" size={18} /> All tests
        </button>

        <div className="intro glass">
          <div className="intro-hero">
            <Icon name={testId === 'sleep' ? 'moon' : testId === 'purpose' ? 'compass' : 'lotus'} size={56} strokeWidth={1.3} />
          </div>
          <p className="eyebrow">{test.title}</p>
          <h2>{test.intro.heading}</h2>
          {test.intro.body.map((p) => (
            <p key={p} className="lead">
              {p}
            </p>
          ))}
          <div className="intro-meta">
            <span>{total} questions</span>
            <span>{test.intro.time}</span>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => setPhase('question')}>
            Begin the test
          </button>
        </div>
      </section>
    );
  }

  if (phase === 'question') {
    const q = test.questions[index];
    const isPurpose = testId === 'purpose';
    return (
      <section className="page runner">
        <div className="runner-top">
          <button type="button" className="back-link" onClick={goBack}>
            <Icon name="back" size={18} /> {index === 0 ? 'Intro' : 'Previous'}
          </button>
          <span className="counter">
            Question {index + 1} of {total}
          </span>
        </div>

        <div className="progress" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="question glass" key={index}>
          <div className="question-art">
            <Icon name={icons[index] || 'lotus'} size={48} strokeWidth={1.3} />
          </div>

          {isPurpose ? (
            <>
              <p className="question-kicker">Pick the one that fits your life right now</p>
              <div className="ab">
                <button
                  type="button"
                  className={`ab-option ${answers[index] === 'a' ? 'selected' : ''}`}
                  onClick={() => choose('a')}
                  aria-pressed={answers[index] === 'a'}
                >
                  <span className="ab-tag">A</span>
                  <span>{q.a}</span>
                </button>
                <button
                  type="button"
                  className={`ab-option ${answers[index] === 'b' ? 'selected' : ''}`}
                  onClick={() => choose('b')}
                  aria-pressed={answers[index] === 'b'}
                >
                  <span className="ab-tag">B</span>
                  <span>{q.b}</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <h3 className="question-text">{q.text}</h3>
              <p className="hint">{q.hint}</p>
              <div className="scale" role="radiogroup" aria-label="Your response">
                {SCALE_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    role="radio"
                    aria-checked={answers[index] === v}
                    className={`scale-option ${answers[index] === v ? 'selected' : ''} ${SCALE_LABELS[v] ? 'named' : ''}`}
                    onClick={() => choose(v)}
                  >
                    <span className="scale-num">{v}</span>
                    {SCALE_LABELS[v] && <span className="scale-label">{SCALE_LABELS[v]}</span>}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="runner-actions">
          <button type="button" className="btn btn-primary btn-wide" onClick={goNext} disabled={!answered}>
            {isLast ? 'Submit and see my result' : 'Next'}
          </button>
          {!answered && <p className="muted small">Choose an answer to continue.</p>}
        </div>
      </section>
    );
  }

  // ---- Result ----
  const band = bandFor(testId, result.score);
  const focus = testId === 'purpose'
    ? test.questions
        .map((q, i) => ({ q, i, value: answers[i] }))
        .filter((x) => x.value === 'a')
    : weakestItems(testId, answers, 3);
  const bandIndex = test.bands.findIndex((b) => b.label === band.label);

  return (
    <section className="page runner">
      <div className={`result-hero glass tone-${band.tone}`}>
        <p className="eyebrow">{test.title} · {monthLabel(result.takenAt)}</p>
        <div className="result-score">
          <span className="big">{result.score}</span>
          <span className="of">/ {test.maxScore}</span>
        </div>
        <span className={`band-pill tone-${band.tone}`}>{band.label}</span>
        <p className="lead result-msg">{band.message}</p>
      </div>

      <div className="glass panel">
        <h3>Where you fall</h3>
        <div className="bands" role="list">
          {test.bands.map((b, i) => {
            const width = ((b.max - b.min + 1) / (test.maxScore + 1)) * 100;
            return (
              <div
                key={b.label}
                role="listitem"
                className={`band-seg tone-${b.tone} ${i === bandIndex ? 'current' : ''}`}
                style={{ flexBasis: `${width}%` }}
                title={`${b.min}–${b.max}: ${b.label}`}
              >
                <span className="band-range">{b.min}–{b.max}</span>
                <span className="band-name">{b.label}</span>
              </div>
            );
          })}
        </div>
        <div className="marker-track" aria-hidden="true">
          <span className="marker" style={{ left: `${(result.score / test.maxScore) * 100}%` }} />
        </div>
      </div>

      <div className="glass panel">
        <h3>What to do next</h3>
        <p className="lead">{band.action}</p>
        {focus.length > 0 && (
          <>
            <p className="muted small">
              {testId === 'purpose'
                ? 'You chose option A on these. Work on them first:'
                : 'Your lowest statements. Focus on these habits first:'}
            </p>
            <ul className="focus-list">
              {focus.map(({ q, i, value }) => (
                <li key={i}>
                  <div>
                    <strong>{testId === 'purpose' ? q.a : q.text}</strong>
                    {testId !== 'purpose' && (
                      <span className="muted small"> · scored {value}</span>
                    )}
                  </div>
                  <span className="habit-tag">
                    Habit {HABITS[q.habit].no}: {HABITS[q.habit].short}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        {focus.length === 0 && testId !== 'purpose' && (
          <p className="muted small">You scored full marks on every statement. Keep it up.</p>
        )}
      </div>

      {best && (
        <div className="glass panel best">
          <div>
            <p className="eyebrow">Your best so far</p>
            <p className="best-score">
              {best.score} / {test.maxScore} <span className="muted small">· {monthLabel(best.takenAt)}</span>
            </p>
          </div>
          <div className="muted small">
            {best.id === result.id ? 'This is your best result.' : `Taken ${fullDate(best.takenAt)}.`}
          </div>
        </div>
      )}

      <p className={`save-state ${saveState}`}>
        {saveState === 'saving' && 'Saving your result…'}
        {saveState === 'saved' && 'Saved to your account. It will show on all your devices.'}
        {saveState === 'error' && 'Could not save right now. It will be retried when you are online.'}
      </p>

      <div className="runner-actions row">
        <button type="button" className="btn btn-ghost" onClick={restart}>
          Retake test
        </button>
        <button type="button" className="btn btn-primary" onClick={onExit}>
          Back to tests
        </button>
      </div>
    </section>
  );
}

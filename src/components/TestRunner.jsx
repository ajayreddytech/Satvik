import { useEffect, useMemo, useRef, useState } from 'react';
import { TESTS, SCALE_LABELS, TEST_HABIT, habitIcon, bandFor, weakestItems } from '../data/tests.js';
import { Icon } from './Icons.jsx';
import { useAuth } from '../lib/AuthContext.jsx';
import { saveResult, loadResults } from '../lib/firebase.js';
import { buildResult } from '../lib/results.js';

const SCALE_OPTIONS = [0, 1, 2, 3, 4];

export default function TestRunner({ testId, onExit }) {
  const test = TESTS[testId];
  const { user } = useAuth();
  const total = test.questions.length;

  const [phase, setPhase] = useState('intro'); // intro | question | result
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Array(total).fill(null));
  const [result, setResult] = useState(null);
  const [saveState, setSaveState] = useState('idle'); // idle | saving | saved | error
  const [history, setHistory] = useState([]);
  const advanceTimer = useRef(null);

  // Stop any pending auto-advance when leaving the runner.
  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  // Each step of the test is a browser history entry, so Back and Forward move between questions.
  // Answers are kept in state, so going back shows what was already chosen.
  useEffect(() => {
    if (window.history.state?.runner !== testId) window.history.pushState({ runner: testId, step: 'intro' }, '');
  }, [testId]);

  useEffect(() => {
    function onPop(e) {
      const s = e.state;
      if (!s || s.runner !== testId) {
        onExit();
        return;
      }
      if (s.step === 'intro') {
        setPhase('intro');
        setIndex(0);
      } else if (s.step === 'result') {
        setPhase('result');
      } else {
        setIndex(s.step);
        setPhase('question');
      }
    }
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [testId, onExit]);

  // Each new step starts at the top. Without this, a shorter screen can leave the page scrolled into empty space.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [phase, index]);

  function goTo(i) {
    window.history.pushState({ runner: testId, step: i }, '');
    setIndex(i);
    setPhase('question');
  }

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
    // Pick an answer and move on to the next question. The last question waits for Submit.
    if (index < total - 1) {
      clearTimeout(advanceTimer.current);
      advanceTimer.current = setTimeout(() => goTo(index + 1), 260);
    }
  }

  function goNext() {
    if (!answered) return;
    if (isLast) {
      submit();
    } else {
      goTo(index + 1);
    }
  }

  function restart() {
    setIndex(0);
    setAnswers(Array(total).fill(null));
    setResult(null);
    setSaveState('idle');
    setHistory([]);
    setPhase('intro');
    window.history.pushState({ runner: testId, step: 'intro' }, '');
  }

  // Leave the test part way through. Unsubmitted answers are discarded and nothing is saved.
  function cancelTest() {
    clearTimeout(advanceTimer.current);
    onExit();
  }

  // Going back is the browser's Back: it steps to the previous question (or the intro) with its answer kept.
  function goBack() {
    window.history.back();
  }

  async function submit() {
    window.history.pushState({ runner: testId, step: 'result' }, '');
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
          <Icon name="back" size={18} /> All Tests
        </button>

        <div className="intro glass">
          <div className="intro-hero">
            <img className="intro-img" src={habitIcon(TEST_HABIT[testId] ?? 1)} alt="" aria-hidden="true" />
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
          <button type="button" className="btn btn-primary" onClick={() => goTo(0)}>
            Begin the Test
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
            <img className="question-img" src={habitIcon(TEST_HABIT[testId] ?? 1)} alt="" aria-hidden="true" />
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
              {/* Phone only: the labels sit under the matching numbers. */}
              <div className="scale-captions" aria-hidden="true">
                {SCALE_OPTIONS.map((v) => (
                  <span key={v}>{SCALE_LABELS[v] || ''}</span>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="runner-actions">
          <div className="runner-nav">
            <button type="button" className="btn btn-ghost nav-btn" onClick={goBack} aria-label="Previous">
              <Icon name="back" size={20} />
              <span>Previous</span>
            </button>
            <button type="button" className="btn btn-ghost nav-btn" onClick={cancelTest} aria-label="Cancel">
              <Icon name="close" size={18} />
              <span>Cancel</span>
            </button>
            <button type="button" className="btn btn-primary nav-btn" onClick={goNext} disabled={!answered}>
              <span>{isLast ? 'Submit' : 'Next'}</span>
              {!isLast && <Icon name="forward" size={20} />}
            </button>
          </div>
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
        <p className="eyebrow">{test.title}</p>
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
        <p className="lead callout">{band.action}</p>
        {focus.length > 0 && (
          <>
            <p className="muted small">
              {testId === 'purpose'
                ? 'You chose option A on these. Work on them first:'
                : 'Your lowest statements. Focus on these first:'}
            </p>
            <ul className="focus-list">
              {focus.map(({ q, i, value }) => (
                <li key={i}>
                  <div>
                    <strong>{testId === 'purpose' ? q.a : q.text}</strong>
                  </div>
                  {testId !== 'purpose' && <span className="focus-score">Scored {value}</span>}
                </li>
              ))}
            </ul>
          </>
        )}
        {focus.length === 0 && testId !== 'purpose' && (
          <p className="muted small">You scored full marks on every statement. Keep it up.</p>
        )}
      </div>

      {history.length > 0 && best && (
        <div className="glass panel best">
          <div>
            <p className="eyebrow">Your best so far</p>
            <p className="best-score">
              {best.score} / {test.maxScore}
            </p>
          </div>
          {best.id === result.id && <div className="muted small">This is your best result.</div>}
        </div>
      )}

      <p className={`save-state ${saveState}`}>
        {saveState === 'saving' && 'Saving your result…'}
        {saveState === 'saved' && 'Saved to your account. It will show on all your devices.'}
        {saveState === 'error' && 'Could not save right now. It will be retried when you are online.'}
      </p>

      <div className="runner-actions row">
        <button type="button" className="btn btn-ghost" onClick={restart}>
          Retake Test
        </button>
        <button type="button" className="btn btn-primary" onClick={onExit}>
          Back to Tests
        </button>
      </div>
    </section>
  );
}

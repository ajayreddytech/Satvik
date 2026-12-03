import { TESTS, bandFor } from '../data/tests.js';

// Build the document stored in Firestore for a finished test.
export function buildResult(testId, answers) {
  const test = TESTS[testId];
  let score;
  if (testId === 'purpose') {
    // answers: array of 'a' | 'b'. Score = number of B answers (higher = more aligned).
    score = answers.filter((x) => x === 'b').length;
  } else {
    score = answers.reduce((sum, v) => sum + v, 0);
  }
  const band = bandFor(testId, score);
  const now = new Date();
  return {
    test: testId,
    score,
    maxScore: test.maxScore,
    band: band.label,
    answers,
    takenAt: now.toISOString(),
    monthKey: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
  };
}

// "MM/YY" label, e.g. 06/26.
export function monthLabel(isoOrKey) {
  let year;
  let month;
  if (/^\d{4}-\d{2}$/.test(isoOrKey)) {
    [year, month] = isoOrKey.split('-').map(Number);
  } else {
    const d = new Date(isoOrKey);
    year = d.getFullYear();
    month = d.getMonth() + 1;
  }
  return `${String(month).padStart(2, '0')}/${String(year).slice(-2)}`;
}

export function fullDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

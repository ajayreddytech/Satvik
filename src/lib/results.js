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

// Year and 1-based month from an ISO timestamp or a "YYYY-MM" key.
function yearMonth(isoOrKey) {
  if (/^\d{4}-\d{2}$/.test(isoOrKey)) {
    const [year, month] = isoOrKey.split('-').map(Number);
    return { year, month };
  }
  const d = new Date(isoOrKey);
  return { year: d.getFullYear(), month: d.getMonth() + 1 };
}

// "MM/YY" label, e.g. 06/26.
export function monthLabel(isoOrKey) {
  const { year, month } = yearMonth(isoOrKey);
  return `${String(month).padStart(2, '0')}/${String(year).slice(-2)}`;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "Mon 'YY" label, e.g. Jun '26.
export function monthLabelShort(isoOrKey) {
  const { year, month } = yearMonth(isoOrKey);
  return `${MONTH_NAMES[month - 1]} '${String(year).slice(-2)}`;
}

export function fullDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

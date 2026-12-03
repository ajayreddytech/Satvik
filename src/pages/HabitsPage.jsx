import { HABITS } from '../data/tests.js';
import { Icon } from '../components/Icons.jsx';

const HABIT_DETAILS = {
  1: {
    icon: 'drop',
    summary: 'Clear waste from the body every day, through regular bowel movements, inner cleansing and clean, calm skin.',
    chapter: 'Chapter 1 · The Twelve-Step Health Test · Chapter 2 · Inner cleansing',
  },
  2: {
    icon: 'leaf',
    summary: 'Eat living, wholesome, plant-based food. Learn what is hiding in packaged food, and cut back on refined and sneaky ingredients.',
    chapters: 'Chapters 3–6 · Packaged food, hidden culprits, animals and milk',
  },
  3: {
    icon: 'moon',
    summary: 'Sleep deeply and wake up refreshed. Keep a steady sleep and wake time, and protect the last hour before bed.',
    chapter: 'Chapters 7–8 · Smarter sleep and waking up early',
  },
  4: {
    icon: 'mountain',
    summary: 'Find movement you enjoy, make it a routine, and celebrate it with others.',
    chapter: 'Chapter 9 · Move, breathe, celebrate',
  },
  5: {
    icon: 'heart',
    summary: 'Let go of grudges, switch off the inner anger, and give your attention, listening and presence to the people you love.',
    chapters: 'Chapters 10–11 · Switching off the inner noise, the most precious gift',
  },
  6: {
    icon: 'compass',
    summary: 'Find your innate strengths, serve others and live with a purpose that makes you want to get out of bed.',
    chapter: 'Chapter 12 · Your purpose is waiting for you',
  },
  7: {
    icon: 'lotus',
    summary: 'Stay calm in chaos. Accept what is out of your hands, and focus on the best thing you can do right now.',
    chapter: 'Chapter 13 · How to stay calm during any chaos',
  },
};

export default function HabitsPage() {
  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">The seven habits</p>
        <h2>Sattvic Habits</h2>
        <p className="muted">The habits taught in the Satvik Revolution class. Each test statement points to one of them.</p>
      </header>

      <ol className="habit-list">
        {Object.values(HABITS).map((h) => {
          const d = HABIT_DETAILS[h.no];
          return (
            <li key={h.no} className={`habit glass tone-${['mint', 'lavender', 'peach', 'rose', 'mint', 'lavender', 'peach'][h.no - 1]}`}>
              <div className="habit-icon">
                <Icon name={d.icon} size={28} />
              </div>
              <div className="habit-body">
                <p className="eyebrow">Habit {h.no}</p>
                <h3>{h.name}</h3>
                <p className="lead">{d.summary}</p>
                <p className="muted small">{d.chapter || d.chapters}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

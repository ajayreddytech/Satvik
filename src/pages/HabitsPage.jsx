import { HABITS } from '../data/tests.js';
import { Icon } from '../components/Icons.jsx';

const HABIT_DETAILS = {
  1: {
    icon: 'drop',
    summary: 'Clear waste from the body every day, through regular bowel movements, inner cleansing and clean, calm skin.',
    steps: [
      { title: 'Eat Your Dinner by 7 p.m.', how: 'Aim to eat dinner by 7 p.m. If that is not possible, eat a light dinner, avoiding an excess of grains and pulses.' },
      { title: 'Start Your Morning with a Glass of Cleansing Juice', how: 'Have a glass of ash gourd juice on an empty stomach each morning, and wait one to one and a half hours before eating. Green juice, fresh coconut water or celery juice are good alternatives.' },
    ],
  },
  2: {
    icon: 'leaf',
    summary: 'Eat living, wholesome, plant-based food. Learn what is hiding in packaged food, and cut back on refined and sneaky ingredients.',
    steps: [
      { title: 'No Dead Food (Eat Living)', how: 'Before buying any food, check which list it falls under (red, yellow or green). Make dead foods invisible in your environment. Replace, not remove.' },
      { title: 'No Refined Food (Eat Wholesome)', how: 'Replace white sugar with unrefined or minimally refined options like dates or jaggery. Choose whole grains and millets over refined grains.' },
      { title: 'No Animal-Based Foods (Eat Plant-Based)', how: 'Quit or reduce meat, fish and eggs. Switch from commercial animal milk to plant-based alternatives like home-made coconut or almond milk.' },
    ],
  },
  3: {
    icon: 'moon',
    summary: 'Sleep deeply and wake up refreshed. Keep a steady sleep and wake time, and protect the last hour before bed.',
    steps: [
      { title: 'Disconnect from Technology One Hour before Sleep', how: 'Create a wind-down routine. Disconnect from technology at least one hour before sleep, and switch to low-stimulation activities such as reading.' },
      { title: 'Wake Up in the Golden Hours (5 a.m.)', how: 'Find a solid reason to wake early, such as your 3M morning routine of movement, meditation and mastery. To wake early, focus on sleeping early.' },
    ],
  },
  4: {
    icon: 'mountain',
    summary: 'Find movement you enjoy, make it a routine, and celebrate it with others.',
    steps: [
      { title: 'Move Every Day, Don’t Miss Twice in a Row', how: 'Find a form of movement that feels like a celebration rather than an obligation. If something comes up, never miss twice in a row. Find an accountability partner.' },
    ],
  },
  5: {
    icon: 'heart',
    summary: 'Let go of grudges, switch off the inner anger, and give your attention, listening and presence to the people you love.',
    steps: [
      { title: 'Let Go of Unresolved Relationships', how: 'Communicate with the people you have strained relationships with, using the techniques in the chapter.' },
      { title: 'Seek First to Understand before Being Understood', how: 'Put aside the urge to advise, interrupt, compare or judge. Give your undivided attention, and share your own thoughts only after you fully understand theirs.' },
    ],
  },
  6: {
    icon: 'compass',
    summary: 'Find your innate strengths, serve others and live with a purpose that makes you want to get out of bed.',
    steps: [
      { title: 'Identify Your Innate Strengths and Use Them to Serve Others', how: 'Identify the unique strengths you are naturally good at, then find ways to use them to serve others. Spend thirty minutes a day practising and honing them.' },
    ],
  },
  7: {
    icon: 'lotus',
    summary: 'Stay calm in chaos. Accept what is out of your hands, and focus on the best thing you can do right now.',
    steps: [
      { title: 'Trust the Divine Plan', how: 'Have faith in the journey laid out for you. Rather than imposing your own plans, turn your focus to expressing gratitude for what you have already received.' },
    ],
  },
};

export default function HabitsPage() {
  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">The seven habits</p>
        <h2>Sātvik Habits</h2>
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
                <ul className="step-list">
                  {d.steps.map((s) => (
                    <li key={s.title}>
                      <strong>{s.title}</strong>
                      <span className="muted small">{s.how}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

import { Icon } from '../components/Icons.jsx';

// Text copied word for word from the final activity pages of the Satvik Revolution (pp. 421–427).
const HABITS = [
  {
    no: 1,
    name: 'Keep a Clean Body Within',
    image: '/habit-icons/habit-1.png',
    tone: 'mint',
    steps: [
      {
        title: 'Eat Your Dinner by 7 p.m.',
        why: 'In a world where our bodies are bombarded with toxins, internal cleanliness is key to health. By eating an early dinner, we allow our inner healer, our praanshakti, adequate time to cleanse the body and remove the toxins from within.',
        how: 'Aim to eat dinner by 7 p.m. On days when this is not possible, the next best option is to eat a light dinner, avoiding an excess of grains and pulses.',
      },
      {
        bonus: true,
        title: 'Start Your Morning with a Glass of Cleansing Juice',
        why: 'Drinking a cleansing juice in the morning on an empty stomach aids the praanshakti in its cleansing work.',
        how: 'Ash gourd juice is an excellent option for a cleansing drink. Just have a glass of it on an empty stomach every morning, and wait for at least one to one and a half hours before eating anything. If you can’t find ash gourd juice, then any green juice, fresh coconut water or celery juice are excellent alternatives.',
      },
    ],
  },
  {
    no: 2,
    name: 'Eat Living, Wholesome and Plant-Based',
    image: '/habit-icons/habit-2.png',
    tone: 'lavender',
    steps: [
      {
        title: 'No Dead Food (Eat Living)',
        why: 'Processed foods (such as chips, store-bought biscuits, breakfast cereals, namkeen, instant noodles, factory-made sauces, etc.) lack the vital life energy that our body needs. These foods are laced with food colours, preservatives and artificial flavours. They are designed to have a long shelf life, but ironically, they actually shorten our life.',
        how: 'Before purchasing any food item, check which list it falls under (red, yellow or green). Additionally, make dead foods invisible in your environment. Out of sight, out of mind. Also remember to replace, not remove.',
      },
      {
        title: 'No Refined Food (Eat Wholesome)',
        why: 'Nature provides foods as whole entities, each element playing an important role in its nourishment and digestion. The moment we remove one part—like the bran in grains—we’re left with a refined food that has lost its nutritional value.',
        how: 'Replace white sugar with unrefined/minimally refined options like dates or jaggery. Opt for whole grains and millets over refined grains.',
      },
      {
        title: 'No Animal-Based Foods (Eat Plant-Based)',
        why: 'Eating meat affects our health on multiple fronts—physically, mentally and spiritually. Furthermore, in the case of dairy, the stress hormones from the cow are transferred to her milk. Additionally, three quarters of the world’s population today struggles to digest the lactose found in milk.',
        how: 'Embrace a plant-based lifestyle by quitting or at least reducing meat, fish and eggs. Switch from commercial animal milk to plant-based alternatives like home-made coconut or almond mylk.',
      },
    ],
  },
  {
    no: 3,
    name: 'Sleep Like a Baby',
    image: '/habit-icons/habit-3.png',
    tone: 'peach',
    steps: [
      {
        title: 'Disconnect from Technology One Hour before Sleep',
        why: 'Deep sleep is our body and mind’s highest healing and recharging time. The prime sleep hours are known to be from 10 p.m. to 2 a.m. Using gadgets just before sleep disrupts melatonin production and overloads our mind with content, disrupting our natural sleep rhythm.',
        how: 'Create a wind-down routine. To do this, disconnect from technology at least one hour before sleep and switch from high-stimulation activities to low-stimulation activities (such as reading, engaging in a recreational hobby, etc.).',
      },
      {
        title: 'Wake Up in the Golden Hours (5 a.m.)',
        why: 'Waking up at 5 a.m. gifts us three extra hours every morning that we can dedicate to our personal growth. It’s like opening a window to our creative genius thoughts and getting access to a flow state.',
        how: 'Establish a solid reason for waking up early. Many find that reason in their ‘3M morning routine’, focusing on movement, meditation and mastery. In addition, remember that in order to wake up early, we simply have to focus on sleeping early.',
      },
    ],
  },
  {
    no: 4,
    name: 'Celebrate Movement',
    image: '/habit-icons/habit-4.png',
    tone: 'rose',
    steps: [
      {
        title: 'Move Every day—Don’t Miss Twice in a Row',
        why: 'When you move your body through various physical activities, you supply your cells with more oxygen, give your whole body a detox, boost your digestive system, and even uplift your mood. A body in motion stays alive. A body without motion decomposes.',
        how: 'The key to consistency is to find a form of movement that feels like a celebration rather than an obligation. Don’t break the chain. If unexpected events come up, don’t miss twice in a row. Also, to ensure consistency, find an accountability partner.',
      },
    ],
  },
  {
    no: 5,
    name: 'Nourish Relationships',
    image: '/habit-icons/habit-5.png',
    tone: 'mint',
    steps: [
      {
        title: 'Let Go of Unresolved Relationships',
        why: 'Just as a constantly running AC in an unused room drains electricity, unresolved relationships—even those from a decade ago—continue to drain your life energy, or praanshakti.',
        how: 'Communicate with the people you have strained relationships with, using the techniques outlined in the chapter.',
      },
      {
        title: 'Seek First to Understand before Being Understood',
        why: 'When we don’t truly listen to others, or only offer shallow forms of listening, we leave them feeling unheard, isolated and misunderstood. Mastering the art of seeking first to understand is underrated but an extremely powerful way to improve our relationships and our overall emotional well-being.',
        how: 'Put aside the desire to offer advice, interrupt, compare or judge while the other person is speaking. Provide them with your undivided attention. Only after ensuring you’ve fully understood their perspective should you share your own thoughts.',
      },
    ],
  },
  {
    no: 6,
    name: 'Live with a Purpose Worth Jumping Out of Bed For',
    image: '/habit-icons/habit-6.png',
    tone: 'lavender',
    steps: [
      {
        title: 'Identify Your Innate Strengths and Use Them to Serve Others',
        why: 'Studies from the Blue Zones show that a common trait among people who live extraordinarily long lives is that they have a deeply ingrained sense of purpose or mission in their lives. This sense of purpose, of having something exciting to look forward to each day, not only engages our mind but also adds a spark to our life, ultimately contributing to our health and longevity.',
        how: 'Start by identifying your innate strengths—your unique birth gifts that you’re naturally good at. Then, find ways to use these strengths to serve others. As a practical first step, devote just thirty minutes a day to practise and hone your innate strengths.',
      },
    ],
  },
  {
    no: 7,
    name: 'Live in the Mode of Surrender',
    image: '/habit-icons/habit-7.png',
    tone: 'peach',
    steps: [
      {
        title: 'Trust the Divine Plan',
        why: 'Living in a mode of surrender allows us to navigate the ups and downs of our life with a sense of ease, without getting stressed or depressed. It allows us to remain unshaken and calm even during chaos.',
        how: 'Trust the Divine plan. Have faith in the journey that has been laid out for you. It’s likely a better plan than anything you could conceive. Rather than imposing your own plans and desires on what you think should happen, turn your focus to expressing gratitude for what you’ve already received.',
      },
    ],
  },
];

export default function HabitsPage() {
  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">The seven habits</p>
        <h2>Sātvik Habits</h2>
      </header>

      <ol className="habit-list">
        {HABITS.map((h) => (
          <li key={h.no} className={`habit glass tone-${h.tone}`}>
            <img className="habit-img" src={h.image} alt="" aria-hidden="true" />
            <div className="habit-body">
              <p className="eyebrow">Habit {h.no}</p>
              <h3>{h.name}</h3>
              <div className="step-stack">
                {h.steps.map((s) => (
                  <div key={s.title} className="step">
                    {s.bonus && <span className="bonus-badge">A bonus suggestion:</span>}
                    <h4 className="step-title">{s.title}</h4>
                    <div className="step-blocks">
                      <div className="block block-why">
                        <span className="block-label">
                          <Icon name="spark" size={14} /> Why
                        </span>
                        <p>{s.why}</p>
                      </div>
                      <div className="block block-how">
                        <span className="block-label">
                          <Icon name="check" size={14} /> How
                        </span>
                        <p>{s.how}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

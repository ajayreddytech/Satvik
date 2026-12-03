// Content for the three Satvik self-assessments, taken from the source PDFs.
// Scoring: each 'scale' question is 0–4 (0 Never, 2 Sometimes, 4 Always; 1 and 3 in between).

export const SCALE_LABELS = { 0: 'Never', 2: 'Sometimes', 4: 'Always' };

export const HABITS = {
  1: { no: 1, name: 'Keep a Clean Body Within', short: 'Clean body' },
  2: { no: 2, name: 'Eat Living, Wholesome and Plant-Based', short: 'Wholesome food' },
  3: { no: 3, name: 'Sleep Like a Baby', short: 'Deep sleep' },
  4: { no: 4, name: 'Celebrate Movement', short: 'Movement' },
  5: { no: 5, name: 'Nourish Relationships', short: 'Relationships' },
  6: { no: 6, name: 'Live with a Purpose Worth Jumping Out of Bed For', short: 'Purpose' },
  7: { no: 7, name: 'Live in the Mode of Surrender', short: 'Surrender' },
};

// The illustrated icon for each habit (cut from the book's picture).
export const habitIcon = (no) => `/habit-icons/habit-${no}.png`;

// Each test's own icon. Health questions carry their own habit, so this is the fallback.
export const TEST_HABIT = { health: 4, sleep: 3, purpose: 6 };
export const TESTS = {
  health: {
    id: 'health',
    title: 'Twelve-Step Health Test',
    short: 'Health',
    tagline: 'Twelve statements about your body and mind.',
    maxScore: 48,
    intro: {
      heading: 'Your current health, at a glance',
      body: [
        'Medical tests are not wrong or unnecessary, and this test is not a substitute for them. It is a simple way to see how your body and mind are doing today.',
        'For each of the twelve statements, choose the option that best describes your experience over the last two weeks: Never (0), Sometimes (2) or Always (4). You can also pick 1 or 3 when that fits better.',
        'Be honest with yourself. This is for you to see, not anyone else.',
      ],
      time: 'About 4 minutes',
    },
    scale: true,
    questions: [
      { text: 'My bowels get cleared every day, without any force or external support.', hint: 'Choose Always if your bowels clear easily at least once a day, without laxatives or excessive water.', habit: 1 },
      { text: "I'm at my ideal weight. I am neither overweight nor underweight.", hint: 'Satisfied with your weight? Always. A little away from your ideal (as per you)? 2. Far away? 0.', habit: 1 },
      { text: 'I have clear skin. No acne or skin problems.', hint: 'Your skin reflects what is happening inside. Clear and calm skin means Always.', habit: 1 },
      { text: 'I feel highly energetic throughout the day.', hint: 'Energetic and excited for daily tasks is Always. Yawning, or feeling lazy or lethargic, means a lower score.', habit: 2 },
      { text: 'I experience a strong sense of hunger once or twice a day.', hint: 'Real hunger is a rumbling in the stomach, not a craving. Feeling full and heavy most of the time means a lower score.', habit: 2 },
      { text: 'I experience deep sleep at night.', hint: 'Falling asleep within 5–10 minutes and sleeping through the night is Always.', habit: 3 },
      { text: 'No part of my body calls out for my attention.', hint: 'Persistent aches, pains or recurring headaches mean a lower score. Normal post-workout soreness does not count.', habit: 4 },
      { text: 'I feel a sense of joy and find myself smiling and laughing during the day.', hint: 'Think about the last three days. Frequent smiling and laughter is Always.', habit: 5 },
      { text: 'I wake up in the morning with excitement, looking forward to my day.', hint: 'Eager to start the day and enjoying your work is Always. Dreading the day or waiting for the weekend means a lower score.', habit: 6 },
      { text: 'I am able to easily let go of unpleasant things that happen to me.', hint: 'Can you move on within a day or two, without going round and round in your head? Always.', habit: 7 },
      { text: "My mind is stable, and it's not easy for someone to make me angry or annoyed.", hint: 'Consistently calm and composed, even when things do not go your way, is Always.', habit: 7 },
      { text: 'I feel genuine love for my close family and friends.', hint: 'Check for grudges, criticism behind their back or jealousy. Genuine love is hard to score a full 4 on, so be honest.', habit: 5 },
    ],
    bands: [
      {
        min: 45, max: 48, label: 'Peak Ultimate Health', tone: 'good',
        message: 'Congratulations! Your current approach to life is working exceptionally well for you.',
        action: 'Keep doing what you are doing. Retake this test three weeks after applying the habits to see how you are progressing.',
      },
      {
        min: 37, max: 44, label: 'Great Health', tone: 'great',
        message: 'Your health is strong. A few statements still have room to grow, and small steps will take you to peak health.',
        action: 'Look at your lowest statements below and work on those habits one at a time.',
      },
      {
        min: 25, max: 36, label: 'Average Health', tone: 'mid',
        message: 'There is room for improvement. Following the seven habits can make a significant difference.',
        action: 'Start with your lowest statements below. Each one points to a habit you can work on.',
      },
      {
        min: 0, max: 24, label: 'Poor Health', tone: 'bad',
        message: 'You may be facing underlying health issues and experiencing low overall well-being. Many people have started here, and steady habits have shown real results in a short time.',
        action: 'Begin with Habits 1 and 3 (clean body and deep sleep). If you have symptoms, see a doctor, because this test is not medical advice.',
      },
    ],
  },

  sleep: {
    id: 'sleep',
    title: 'Sleep Score',
    short: 'Sleep',
    tagline: 'Find out whether you are getting deep sleep or light sleep.',
    maxScore: 28,
    intro: {
      heading: 'Calculate your sleep score',
      body: [
        'A clinical sleep assessment gives the full picture, but this short test shows where your sleep stands today.',
        'It covers seven parameters. For each one, choose Never (0), Sometimes (2) or Always (4), or pick 1 or 3 in between. Base your answers on the last two weeks.',
      ],
      time: 'About 2 minutes',
    },
    scale: true,
    questions: [
      { text: 'I fall asleep quickly after getting into bed. It takes me just a few minutes to fall asleep after my head touches the pillow.', hint: 'Within a few minutes of your head touching the pillow is Always.', habit: 3 },
      { text: 'I get uninterrupted sleep at night. Once I close my eyes at night, I wake up directly in the morning.', hint: 'Sleeping through without waking in the middle of the night is Always.', habit: 3 },
      { text: "I don't keep repeatedly hitting the snooze button in the morning. When it's time to wake up, I rise promptly.", hint: 'Rising promptly when the alarm goes off is Always.', habit: 3 },
      { text: 'I wake up in the morning feeling refreshed and ready to tackle the day with a sense of enthusiasm.', hint: 'Refreshed and eager to start the day is Always.', habit: 3 },
      { text: 'I have plenty of energy in the day without needing tea or coffee.', hint: 'Energy that lasts all day without caffeine is Always.', habit: 2 },
      { text: 'I stay active and alert throughout the day without feeling drowsy or sleepy.', hint: 'No afternoon crash or drowsiness is Always.', habit: 3 },
      { text: "I don't oversleep on weekends. I wake up at roughly the same time on Saturdays and Sundays as I do on weekdays.", hint: 'A steady wake-up time, including weekends, is Always.', habit: 3 },
    ],
    bands: [
      {
        min: 0, max: 7, label: 'Zombie Zone', tone: 'bad',
        message: 'Your sleep quality is dangerously low. It is crucial to take control of your sleep situation as soon as possible.',
        action: 'Start with a fixed wake-up time, keep your phone out of reach at night, and try a screen-free hour before bed.',
      },
      {
        min: 8, max: 15, label: 'Alert Zone', tone: 'low',
        message: 'You are struggling to get solid rest at night, which leads to tiredness through the day.',
        action: 'Protect your sleep window: aim for a consistent bedtime and wake-up time, and keep the last hour before sleep calm.',
      },
      {
        min: 16, max: 21, label: 'Light Sleep Zone', tone: 'mid',
        message: 'You experience disrupted sleep phases from time to time. Your sleep is satisfactory, but with a few changes you can make it excellent.',
        action: 'Fine-tune your evening routine and look at the statements you scored lowest.',
      },
      {
        min: 22, max: 28, label: 'Deep Sleep Zone', tone: 'good',
        message: 'Congratulations! Your sleep quality is strong, with long stretches of deep sleep.',
        action: 'Keep your routine steady. The book suggests retaking the test after twenty-one days to track any change.',
      },
    ],
  },

  purpose: {
    id: 'purpose',
    title: 'Purpose Check',
    short: 'Purpose',
    tagline: 'Are you living a life aligned with your purpose?',
    maxScore: 6,
    scoreLabel: 'Option B answers',
    intro: {
      heading: 'Are you living your purpose?',
      body: [
        'A sense of purpose and something to look forward to is closely linked with peak health.',
        'There are six questions, each with an option A and an option B. Pick the one that most closely matches your current situation, thinking about the last thirty days. Be honest for an accurate result.',
      ],
      time: 'About 2 minutes',
    },
    scale: false,
    questions: [
      { a: "I don't really have anything to look forward to in my day. I have to push myself out of bed.", b: 'I feel excited to get out of bed in the morning, looking forward to each day.', habit: 6 },
      { a: "I can't wait for Friday evenings to come.", b: 'I genuinely look forward to Monday mornings.', habit: 6 },
      { a: 'My days are long and draggy. I keep waiting for the next break.', b: 'My days fly by! I am easily able to get absorbed in the roles I fulfil.', habit: 6 },
      { a: 'Being appreciated for what I do is important for me.', b: 'The work itself gives me joy. Even if I did not get appreciation, I would still be happy.', habit: 6 },
      { a: 'If I am offered a little bit more money or a reward for another work, I would happily quit what I am currently doing.', b: 'I am happy doing what I do. I would not want to change it, even if I received some more money in another role.', habit: 6 },
      { a: 'I frequently have doubts if my work is making a positive contribution to the world.', b: "I go to bed feeling fulfilled as I'm able to add value to the world through my actions.", habit: 6 },
    ],
    bands: [
      {
        min: 4, max: 6, label: 'Aligned', tone: 'good',
        message: "You are on a path that is aligned with your purpose.",
        action: 'Keep it up. Use your strengths to serve others, and keep practising them for about thirty minutes each day.',
      },
      {
        min: 3, max: 3, label: 'Mixed', tone: 'mid',
        message: 'A mix of As and Bs is natural, as life is not always black and white.',
        action: 'Think about which answers were A and what would move them to B. Focus on finding your innate strengths.',
      },
      {
        min: 0, max: 2, label: 'Not Aligned', tone: 'bad',
        message: 'Your life is not yet aligned with your purpose. This is an opportunity for introspection and growth.',
        action: 'Ask trusted people what your innate strengths are, practise them for about thirty minutes a day, and look for small ways to serve others.',
      },
    ],
  },
};

export const TEST_ORDER = ['health', 'sleep', 'purpose'];

// Band lookup. Purpose uses the number of B answers.
export function bandFor(testId, score) {
  const test = TESTS[testId];
  return test.bands.find((b) => score >= b.min && score <= b.max) || test.bands[test.bands.length - 1];
}

// Lowest-scoring scale questions (for "what do I need to do").
export function weakestItems(testId, answers, count = 3) {
  const test = TESTS[testId];
  return test.questions
    .map((q, i) => ({ q, i, value: answers[i] ?? 0 }))
    .filter((x) => x.value < 4)
    .sort((a, b) => a.value - b.value || a.i - b.i)
    .slice(0, count);
}

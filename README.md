# Sātvik

**Track your health, sleep and purpose, and see your progress over time.**

Sātvik turns the self-assessments from the *Satvik Revolution* book into a simple, private app. Take a test, get an honest score, and see how you're changing month by month, on every device you use.

## The problem

Most people never measure their wellbeing. They feel tired, unfocused or unsure of their direction, but they have no clear way to see where they stand or whether their habits are working. Paper tests get lost, and nobody tracks the results over time.

## The solution

Sātvik gives people three short, evidence-informed self-assessments, each with a clear score, a plain-language result and concrete next steps:

- **Twelve-Step Health Test:** how well your daily habits support your body.
- **Sleep Score:** how restorative your sleep really is.
- **Purpose Check:** how aligned your life is with what matters to you.

Each result is saved to your Google account, so your history follows you from phone to laptop.

## What makes it different

- **Guidance, not just a number.** Every result comes with a band, what it means and what to do next, linked to the habits taught in the book.
- **Progress you can see.** Score tables and charts show how your habits change over time.
- **Works like a native app.** Install it to your home screen. It runs full-screen, works offline and syncs when you reconnect.
- **Private by design.** Each person can only read and write their own results.
- **Free to start.** It runs on free-tier services: Firebase for sign-in and data, and Vercel for hosting.

## Why it matters

- **Prevention at scale.** Simple self-checks help people spot problems early, long before they become a doctor's visit.
- **Accessible.** No clinic, no appointment and no cost. Anyone with a phone can start.
- **Behaviour change.** Tracking makes habits visible, and visible habits are easier to keep.
- **For programmes and sponsors.** Wellness teams, schools, community groups and sponsors can use it to support healthier routines, with each person's data kept under their own account.

## Quick start

```bash
npm install
cp .env.example .env    # add your Firebase web config
npm run dev             # http://localhost:5173
```

Deploy to Vercel and point Firebase at your domain to go live.

## Disclaimer

Sātvik is a self-assessment tool for personal reflection. It is not a medical diagnosis. If you have symptoms or health concerns, see a doctor.

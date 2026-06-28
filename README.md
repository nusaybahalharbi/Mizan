# Mizan — Investor Site

A premium, interactive investor experience for **Mizan**, built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**. Dark, animated, fully responsive, and ready to deploy on Vercel.

## What's inside

- One-page scroll narrative: Hero → Vision → Problem → Product ecosystem → Why now → Market → Business model → Roadmap → Founder → Investor CTA
- Interactive product switcher with four live, animated dashboard mockups (GRC Expert, SOC AI, Marketing Intelligence, Hajj & Umrah AI)
- Clickable, animated roadmap
- Scroll-triggered reveals, animated counters, hover micro-interactions
- All content centralised in `lib/content.js` for easy editing

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel (recommended)

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: **Next.js** (auto-detected). No env vars needed.
4. Click **Deploy**. Done.

Or from the terminal:

```bash
npm i -g vercel
vercel
```

## Edit the content

- **Copy & data:** `lib/content.js` (products, market numbers, roadmap, founder, pricing).
- **Brand colours & fonts:** `tailwind.config.js` and `app/globals.css`.
- **Founder name / contact:** `lib/content.js` (`FOUNDER`) and `components/CTA.js` (email + prototype link).

## Notes

- Replace `hello@mizan.ai` and the `mizan.ai` domain in `app/layout.js` and `components/CTA.js` with your real contact details before presenting.
- Fonts load from Google Fonts at build time (handled automatically by Vercel).

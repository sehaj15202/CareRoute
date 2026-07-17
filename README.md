# CareRoute

**Where do we go right now?** When someone in your house is sick at 9pm, CareRoute doesn't just show wait times — it routes you to the fastest safe place to be seen: ER, urgent care, walk-in clinic, pharmacist, or a virtual doctor.

Mobile-first PWA, piloting in Peel & West GTA. See [`docs/mvp-spec.md`](docs/mvp-spec.md) for the full product spec and [`docs/prototype.html`](docs/prototype.html) for the original single-file prototype this app is built from.

## The flow

1. **Safety gate** — persistent 911 bar; emergency guidance always comes first and is never adjacent to anything monetized.
2. **Who + what** — two taps: who is sick (child / adult / senior) and a symptom *category* (not a diagnosis).
3. **Ranked options** — one fastest-first list mixing care levels: virtual doctor, pharmacist (Ontario minor-ailments program), walk-in / urgent care, ER — each with time-to-seen, distance, and one action button.

## Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript) — mobile-first PWA
- Care options and category routing live in [`lib/care-data.ts`](lib/care-data.ts) — currently mock data; production replaces this with scraped hospital feeds + a phone-verified clinic database (spec §3)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Disclaimer

CareRoute is an independent information service, not medical advice, and is not affiliated with any hospital. For free 24/7 nurse advice in Ontario call 811. In an emergency call 911.

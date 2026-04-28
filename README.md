# khaate

> An India-first AI agent that roasts your Swiggy order history in Hinglish and turns the verdict into a 9:16 Instagram-Story share card.

Built on Swiggy MCP. Made by [HyperBrain Labs](https://hyperbrainlabs.com).

## Stack

- Next.js 15 (App Router) + Tailwind 3
- Fraunces serif + Inter + Geist Mono
- `@vercel/og` for the share-card images (1200×630 + 1080×1920)
- Web Share API for native Instagram Story share on mobile
- Edge runtime for OG endpoints

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Routes

| Path | What it does |
|---|---|
| `/` | Landing — hero + archetypes + hall of shame + sticky CTA |
| `/verdict/[id]` | Generated verdict (full-bleed dossier) |
| `/api/roast` | POST — generates a stub roast, returns `{id}` |
| `/api/og` | 1200×630 share card |
| `/api/og-story` | 1080×1920 Instagram Story card |

## Deploy

```bash
vercel --prod
```

The OG endpoints use the edge runtime; everything else is static / server.

## Voice rules

- Hinglish-first (mostly Hindi-Roman, English only where it natively code-switches)
- Sarcastic, sharp — slightly mean best friend
- Roast eating habits, never income/class/family
- No emojis. No preamble. Punchlines, not paragraphs.

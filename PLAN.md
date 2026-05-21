# PLAN.md

## Goal
Build a cute avatar virtual world where users create boy/girl avatars with usernames and explore a 2D world with NPC players and chat.

## Stack
Next.js 14 App Router + Tailwind v3 + TypeScript + Vercel

## File Tree
- `package.json` — deps
- `tsconfig.json` — TS config
- `tailwind.config.ts` — Tailwind
- `postcss.config.js` — PostCSS
- `next.config.mjs` — Next config
- `app/layout.tsx` — root layout
- `app/globals.css` — global styles
- `app/page.tsx` — full game (login + world + movement + chat + NPCs)
- `components/AvatarSVG.tsx` — SVG avatar renderer
- `components/LoginScreen.tsx` — avatar creation UI
- `components/GameWorld.tsx` — game world with movement, NPCs, chat

## Data / API
localStorage for player persistence. NPC players are simulated client-side.

## Open Questions
- Multiplayer backend: defaulting to simulated NPCs (no backend needed)
- World size: defaulting to 3000x2000px scrollable world

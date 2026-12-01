# AMG AI Agent v2

A monochrome, mobile-first AI agent workspace built with Next.js 14 App Router, TypeScript, Tailwind CSS and lucide-react.

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`
3. Add your `GEMINI_API_KEY` (optional; without it the chat route responds in demo mode)
4. Start the app: `npm run dev`

Open http://localhost:3000.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run typecheck` — TypeScript check

## Notes

The upgrade screen is a UI preview only and does not process payments. Agent, memory and conversation content is local mock data. The chat endpoint uses Gemini when `GEMINI_API_KEY` is configured.

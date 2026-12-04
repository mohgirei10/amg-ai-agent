# AMG AI Agent — Premium Workspace

A mobile-first AI agent workspace built with Next.js 14 App Router, TypeScript, Tailwind CSS and lucide-react. The interface uses AMG's charcoal, crimson and silver palette.

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`
3. Add your Gemini API key to `GEMINI_API_KEY`
4. Run `npm run dev` and open http://localhost:3000

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run typecheck` — TypeScript check

## AI configuration

The server-side `/api/chat` route calls Google's Gemini Interactions API. The default model is `gemini-3.8-flash`; override it with `GEMINI_MODEL` if your Google AI project has access to a different supported model. Keep `GEMINI_API_KEY` in `.env.local` and never expose it through a `NEXT_PUBLIC_` variable. Without a key, the API returns a demo-mode response.

## Included experience

- Specialist agents for research, coding, writing and business
- Agent-specific system prompts and suggested starting prompts
- Conversation history saved locally in the current browser
- Copy and regenerate assistant responses, stop waiting for a response, and retry failed requests
- Responsive dashboard, agent profiles, tools, memory, settings and upgrade preview
- Keyboard-friendly chat composer and reduced-motion support

## Current limitations

- Conversation history is stored in browser local storage; it is not synced across devices or accounts.
- Authentication, memory management, billing and the upgrade screen are UI previews, not connected production services.
- The chat response is returned as a complete response rather than token-by-token streaming.
- Stopping a response cancels the browser request; it may not stop generation already running upstream.

Before production, add authenticated user sessions, database-backed conversations, server-side rate limiting, abuse monitoring, billing integration and automated tests.

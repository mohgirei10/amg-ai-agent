# AMG Premium v3 — Changes

## Visual system
- Applied the requested charcoal `#141515`, crimson `#D40000`, and silver `#B9BCC2` palette.
- Reworked glass surfaces, borders, focus rings, primary buttons, selected navigation, and active states for a consistent dark interface.

## Workspace and agents
- Added quick-start shortcuts for research, coding, and writing to the home dashboard.
- Added specialist agent shortcuts and kept the existing agent profile routes.
- Retained the existing Next.js App Router pages and navigation structure.

## Chat experience
- Added suggested prompts for new conversations.
- Added copy and regenerate actions for assistant responses.
- Added a stop-waiting control, retry affordance, error feedback, and keyboard shortcuts.
- Added browser-local conversation persistence and a dynamic history screen.
- Kept Gemini calls on the server through `/api/chat`, with request validation and the configured Interactions API model.

## Production notes
- Chat is currently request/response, not token streaming.
- Browser-local history is not account-synced.
- Auth, memory, billing and subscription remain UI previews. Add a database, real auth, rate limiting, monitoring and billing before launch.

# Specification

## Summary
**Goal:** Build a single public, sugar-mama themed (tasteful) chat room where users can post text messages and view recent messages with a luxury lounge visual style.

**Planned changes:**
- Backend (single Motoko main actor): add persistent message storage with stable-state upgrades, an update API to create messages (text, createdAt, optional alias), and a query API to list recent messages with limit + optional cursor/pagination.
- Backend validation & safety: enforce max message length, reject empty/whitespace-only messages, and apply simple per-principal rate limiting with clear rejection errors.
- Frontend chat screen: implement message composer (optional alias + message), message list with timestamps, loading/error UI for posting, and automatic refresh via React Query polling plus immediate refresh after posting.
- Frontend UI/UX: apply a coherent “luxury lounge” theme (deep charcoal + champagne gold + cream) using Tailwind/Shadcn with a responsive, card-based layout; include a brief community guideline note in English.
- Frontend assets: add and reference required generated static images from `frontend/public/assets/generated` in the UI while maintaining readability/contrast.

**User-visible outcome:** Users can open a single public chat room, read recent messages, post a new message with an optional alias, see timestamps, and experience automatic periodic updates; if they violate rules (empty/too long/rate limit), they see a clear error message.

# Orvexa — Modern, intelligent communication

Orvexa is a multilingual AI-powered customer support SaaS platform built with Next.js (App Router), TypeScript, Tailwind CSS, Recharts, and Zod.

## Supported Languages


- **English** (`en`)
- **Tamil** (`ta` — தமிழ்)
- **Hindi** (`hi` — हिन्दी)
- **German** (`de` — Deutsch)
- **French** (`fr` — Français)

Translation dictionaries live in `messages/` (`en.json`, `ta.json`, `hi.json`, `de.json`, `fr.json`) with RTL-ready locale configuration in `src/lib/i18n/`.

## Key Features

- **Global Language System:** Language selector in the public navbar, auth pages, admin workspace, customer portal, and profile settings with saved preferences.
- **Multilingual Inbox:** Detects incoming message languages, preserves original messages alongside translated views, and supports bidirectional replies.
- **AI Reply Assistant:** Server-side suggestion endpoint (`/api/ai/suggest`) that drafts replies in the customer's preferred language, grounds against company-scoped approved policies, and flags sensitive actions for human review.
- **Multilingual Knowledge Base:** Create articles, track untranslated content, and separate unverified machine translations from approved company policies.
- **Language Analytics:** Metrics computed from active company records (tickets, resolution time, satisfaction, translations, and AI drafts).
- **Customer Portal:** Submit tickets, track status updates, read translated help articles, and receive notifications in the chosen language.

## Tech Stack

- Next.js (App Router) & React
- TypeScript
- Tailwind CSS
- Lucide React icons & Recharts
- React Hook Form & Zod
- Server-side API routes (`/api/translate`, `/api/ai/suggest`)

## Current Status

This is a front-end demo with sample data. These parts are still to be built:

- [ ] Real authentication (the login form currently accepts any password of 6+ characters)
- [ ] A database (`src/lib/db/schema.ts` holds TypeScript types only)
- [ ] Real translation (`/api/translate` uses a fixed phrase list and placeholders)
- [ ] Real AI drafting (`/api/ai/suggest` uses reply templates)

## Backend Roadmap

**Planned backend: Supabase (Postgres).** The data is relational, and Row Level Security can isolate each company inside the database.

### 1. Database

- [ ] Create `companies`, `memberships`, `tickets` and `messages` tables
- [ ] Add `message_translations`, `knowledge_articles` and `audit_logs`
- [ ] Enable Row Level Security on every table, with explicit grants and policies
- [ ] Test that one company cannot read another company's data

### 2. Authentication

- [ ] Replace the demo login with Supabase Auth
- [ ] Protect `/admin` and `/portal` on the server
- [ ] Read role and company from the database, never from the browser

### 3. API Security

- [ ] Require a signed-in user in every API route
- [ ] Load tickets and articles on the server (`/api/ai/suggest` currently trusts what the browser sends)
- [ ] Validate request bodies with Zod
- [ ] Add rate limits
- [ ] Remove the `simulateFailure` flag in production

### 4. Translation

- [ ] Connect a translation provider on the server
- [ ] Keep the original message unchanged
- [ ] Save translations to avoid repeat requests
- [ ] Show "unavailable" on failure instead of placeholder text
- [ ] Ask native readers to check Tamil and Hindi quality

### 5. AI Replies

- [ ] Search approved articles with `pgvector` and a multilingual embedding model
- [ ] Draft replies only from the matching company's articles
- [ ] Require agent approval before sending

### 6. Realtime and Analytics

- [ ] Show new messages live with Supabase Realtime
- [ ] Record status changes with timestamps for resolution metrics

### Environment Variables (when Supabase is added)

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY` (server only, never commit)

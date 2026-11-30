# DP-600 Learning Game — Product Specification

**Version**: 4.0  
**Date**: 2026-11-30  
**Status**: Forked from the PL-300 app; content phase not started

> Section numbers are load-bearing. `frontend/src/lib/spacing.ts` cites §9,
> the constitution cites §8 and §13, and the feature specs under `specs/`
> cite §6, §7, and §10.2. Renumber only with a matching sweep.

---

## 1. Overview

### 1.1 Product Summary

A mobile-first, gamified web application for preparing for the **Microsoft
Certified: Fabric Analytics Engineer Associate** certification (Exam DP-600). A
curated question bank drives multiple-choice quizzes, one Microsoft Learn
module at a time, plus a spaced-repetition Daily Review that pulls whatever is
due today. A code-review mode for SQL, KQL, and PySpark snippets exists in
the codebase but is switched off at launch (§6.2).

The app is a fork of the PL-300 study app, itself a port of the DP-700 app.
Everything exam-agnostic — modes, spaced repetition, progress, Pro tier, PWA —
carried over unchanged; the exam taxonomy, branding, and question bank are
DP-600's own. Sections that still describe PL-300 decisions (personas, the
sample item in §6.1, some resolved decisions in §15) are kept as history.

### 1.2 Goals

- Make DP-600 exam prep engaging, bite-sized, and habit-forming
- Cover all three official DP-600 exam domains with structured progression
- Track learner progress and surface weak areas intelligently
- Follow the official Microsoft Learn path, so a learner can quiz each module
  right after studying it

### 1.3 Non-Goals (v1)

- No social/multiplayer features
- No video content
- No native mobile app (PWA is the delivery vehicle)
- No runtime AI. The production app makes no outbound calls to any AI
  provider; see §7.
- No Power BI Desktop simulation (no hands-on report or model building)

Offline support is **shipped** — the PWA precaches the app shell and question
bank, so a session can be completed without a connection (§13, Phase 4).

---

## 2. Target Users

| Persona | Description |
|---|---|
| **The Career Switcher** | Moving into data-analyst roles, studying part-time |
| **The Excel Power User** | Already builds reports in Excel, learning Power Query, DAX, and the Power BI service |
| **The Student** | University or bootcamp learner, exam in 4–8 weeks |

All personas share: **mobile-first usage**, **short study sessions (5–15 min)**, **need for immediate feedback**.

---

## 3. Tech Stack

### 3.1 Frontend

| Layer | Technology | Rationale |
|---|---|---|
| Framework | React 18 + Vite 5 | Fast builds, large ecosystem, easy deployment |
| Styling | Tailwind CSS 3 | Mobile-first utilities, consistent design system |
| Components | Hand-rolled | No component library; the surface is small enough that a dependency would cost more than it saves |
| Routing | React Router 6 | SPA navigation between game modes |
| State | Zustand 4 | Lightweight global state (session, progress), persisted to localStorage |
| Animations | Framer Motion 11 | Transitions and score reveals; disabled under `prefers-reduced-motion` |
| Syntax highlighting | Shiki 4 | Used by Code Review; currently ships the `python`, `sql`, `kql`, `json` grammars inherited from DP-700 (§6.2) |
| PWA | vite-plugin-pwa (Workbox) | Precached shell + offline sessions |

### 3.2 Backend / API

| Layer | Technology | Rationale |
|---|---|---|
| Database | Supabase (Postgres) | Question bank, user progress, subscriptions |
| Auth | Supabase Auth | Email magic link |
| Edge Functions | Supabase Functions (Deno) | Stripe checkout, billing portal, webhook |

There is no bespoke API tier. The client talks to PostgREST directly, and
row-level security is the authorization boundary.

### 3.2.1 Content Authoring Tooling (Offline, Not Runtime)

| Layer | Technology | Rationale |
|---|---|---|
| Markdown importer | `tools/import/md-quiz.ts` | Converts practice-quiz markdown in `bank/knowledge/` into seed JSON. The primary content path. |
| Authoring AI | Anthropic Claude (developer-side) | Drafts and expands bank entries during content production |
| Authoring scripts | Local Node scripts under `tools/` | Generate JSON, validate schemas, seed Supabase |

The production runtime makes **no** outbound calls to any AI provider. Claude
is used by the maintainer to author content offline; the resulting JSON is
reviewed by a human and committed to the seed bank before reaching users.

### 3.3 Hosting & DevOps

| Concern | Choice |
|---|---|
| Hosting | Vercel project `azure-dp-600` (`vercel.json`: builds in `frontend/`, publishes `frontend/dist`); live at `azure-dp-600-azure-over-lunch.vercel.app`, deploys on push to `main` |
| Database | Supabase project `ryzwrfsvipxuabrmjrts` (DP-600) |
| CI/CD | GitHub Actions — `data-layer.yml` (schema + seed) and `lighthouse.yml` (perf/a11y gate) |
| Environment | `frontend/.env.local` and `tools/.env.local` locally; Vercel env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) in production and preview |
| Monitoring | Supabase logs, Vercel Web Analytics |

---

## 4. Information Architecture

```
/                        → Home / Dashboard
/learn                   → Mode selector
/learn/quiz              → MCQ quiz session
/learn/code-review       → Code review drill (redirects to /learn while switched off, §6.2)
/learn/daily-review      → Spaced-repetition queue (dispatches across modes)
/progress                → Stats, streaks, weak areas
/history                 → Past quiz attempts (spec 014)
/settings                → Account, preferences
/settings/billing        → Plan view, upgrade / manage
/whats-in-pro            → Pro tier explainer
/sign-in, /auth/callback → Magic-link auth
/legal/privacy, /legal/terms
/admin                   → Question editor (admin-gated)
```

---

## 5. Game Structure

### 5.1 Level System

Levels are XP thresholds, not content gates — every question is available
from the first session.

| Level | Name | XP required |
|---|---|---|
| 1 | **Foundation** | 0 |
| 2 | **Practitioner** | 500 |
| 3 | **Analyst** | 2,000 |
| 4 | **Expert** | 5,000 |

Thresholds are enforced by `levelFromXp`. The names are a spec-level concept
only — the UI renders the numeric level, so renaming a tier costs nothing.

### 5.2 DP-600 Exam Domains

Per the study guide's skills measured as of **19 October 2026**. Slugs are the
canonical identifiers used in the type system, the `questions_domain_chk`
constraint (migration `0021_dp600_domain_chk.sql`), and every content file.

| Domain | Slug | Weight | Representative topics |
|---|---|---|---|
| Maintain a data analytics solution | `maintain-solution` | 25–30% | Workspace and item access, row/column/object/file-level security, sensitivity labels, endorsement, Git version control, .pbip projects, deployment pipelines, impact analysis, XMLA endpoint, reusable assets |
| Prepare data | `prepare-data` | 45–50% | Data connections, OneLake catalog and Real-Time hub, choosing a data store, views/functions/stored procedures, star schemas in a lakehouse or warehouse, cleaning and joining, querying with the Visual query editor, SQL, KQL, and DAX |
| Implement and manage semantic models | `semantic-models` | 25–30% | Storage modes, relationships and bridge tables, DAX variables and functions, calculation groups, field parameters, composite models, DAX performance, Direct Lake, incremental refresh |

The full topic lists and the five official learning paths live in
`exams.config.json`, which is the single source of truth for taxonomy. The
frontend mirrors the domains and learning-path titles in
`frontend/src/lib/questions/types.ts`.

---

## 6. Game Modes

### 6.1 Multiple Choice Quiz (MCQ)

**Purpose**: Simulate exam conditions, test applied knowledge.

**Flow**:

1. User picks a Microsoft Learn module (or a mixed all-modules quiz) and a
   question count
2. Optional: enable timer (45 seconds per question). The real exam allows
   100 minutes for roughly 40–60 questions, so the timer is deliberately
   tighter than exam pace.
3. Question displayed with its options
4. On answer:
   - **Correct**: green highlight + explanation
   - **Incorrect**: red on chosen, green on correct + explanation
5. "Next" → advances
6. End screen: score %, time taken, per-domain breakdown, weak domains flagged

**Option count is variable.** Most items carry four options (A–D). Items
derived from true/false source questions carry exactly two (A = True,
B = False). The renderer draws whichever letters the item actually has;
nothing may assume four.

**Question Data Fields**:
```json
{
  "id": "uuid",
  "type": "mcq",
  "domain": "model-data",
  "topic": "Use DAX time intelligence functions in semantic models",
  "difficulty": 2,
  "source": "bank",
  "tags": ["module:dax-power-bi-time-intelligence", "path:lp3", "primary-path:lp3"],
  "content": {
    "question": "Which requirement must a table meet before DAX time intelligence functions can use it as a date table?",
    "options": {
      "A": "It must be created in Power Query",
      "B": "It must contain one row per day with no gaps across complete years",
      "C": "It must use a text column as its key",
      "D": "It must be on the many side of every relationship"
    },
    "correct": "B",
    "explanation": "Time intelligence functions need a contiguous date column: one row per day, no gaps, spanning whole years..."
  }
}
```

**UX Notes**:

- Timer shown as a shrinking ring around the question number
- Keyboard shortcuts on desktop: A/B/C/D
- Results screen shows domain breakdown and per-domain accuracy

### 6.2 Code Review

**Status**: **Switched off at launch.** `CODE_REVIEW_ENABLED` in
`frontend/src/lib/features.ts` is `false`, mirroring `gameModes.codeReview` in
`exams.config.json`. With it off, the Learn card, the Daily Review link, and
the post-quiz "review missed" link are hidden, and `/learn/code-review/*`
redirects to `/learn`. Flipping the flag restores all of it.

**Purpose (when enabled)**: Drill the two formula languages PL-300 leans on —
DAX and Power Query M.

**Sub-modes**:

| Sub-mode | Task |
|---|---|
| `find-the-bug` | One deliberate flaw in an 8–20 line snippet; identify it |
| `what-does-this-do` | Read the snippet, pick the accurate description |
| `fill-the-blank` | Exactly one `___BLANK___`; pick the only valid completion |

**Languages**: the schema and highlighter still carry the DP-700 set
(`python`, `sql`, `kql`, `json`). Turning the mode on for PL-300 requires
adding `dax` and `m` to `CodeReviewLanguage`, both JSON Schemas, and the Shiki
grammar list, then authoring items. Until then the bank holds no code-review
items and `exams.config.json` targets zero of them.

**Data Fields (illustrative, once `dax` exists)**:
```json
{
  "id": "uuid",
  "type": "code-review",
  "domain": "model-data",
  "topic": "CALCULATE",
  "difficulty": 3,
  "content": {
    "sub_mode": "find-the-bug",
    "language": "dax",
    "snippet": "Sales LY =\nCALCULATE(\n    [Total Sales],\n    SAMEPERIODLASTYEAR('Sales'[OrderDate])\n)",
    "prompt": "This measure returns blank in every visual. What is wrong?",
    "options": { "A": "...", "B": "...", "C": "...", "D": "..." },
    "correct": "A",
    "explanation": "Time intelligence should reference the marked date table, not a fact-table date column..."
  }
}
```

Authoring guidance lives in `tools/author/prompts/code-review.md`.

### 6.3 Daily Review

Pulls every item whose `next_review` has come due and dispatches each to its
native mode UI in one session. Capped at `DAILY_REVIEW_CAP` (30) items; an
"extend" action pulls the next batch of the same size. Only the first,
non-extended batch earns the streak bump and the +20 XP bonus, so extending
is unlimited practice without inflating either number.

### 6.4 Retired and never-built modes

Recorded so the history stays legible. All three predate the PL-300 port:

- **Flashcards** — shipped (spec 004), removed 2026-08-06 in the DP-700 app.
  The bank is built from practice-quiz markdown whose true/false section
  imports as a two-option MCQ, leaving no producer of flashcard items.
  Migration `0015_drop_flashcards.sql` dropped the type.

- **Product Identification** — specified in the original 1.0 draft, never
  built. Replaced by Code Review (spec 006). The `product-id` type never
  existed in the database.

---

## 7. AI-Assisted Content Authoring (Offline)

Claude is used **by the maintainer**, not by end users. The production app
never calls an AI API.

### 7.1 Content paths

| Path | Use |
|---|---|
| **Markdown import** (primary) | Author a practice quiz per Microsoft Learn module as markdown in `bank/knowledge/`, run `pnpm -C tools import:md`. Sections A and C become MCQs, Section B becomes two-option true/false MCQs. IDs are UUIDv5 over `<file>#<number>`, so re-import is idempotent. The header line names the DP-600 domain(s) in prose ("Maintain a data analytics solution", "Prepare data", "Implement and manage semantic models"). |
| **Claude drafting** | `pnpm -C tools author draft` for topics the markdown doesn't cover. |

### 7.2 Authoring Workflow

1. Maintainer runs a local Node script under `tools/author/` that prompts
   Claude with domain, topic, difficulty, existing item IDs to avoid, and the
   JSON schema.

2. Claude returns JSON; the script validates against the schema in §8.
3. Maintainer reviews each item, edits as needed, and commits the reviewed
   JSON to the seed file.

4. `pnpm -C tools seed` writes items into Supabase with `source:
   "ai-generated"` and the human reviewer's initials.

### 7.3 Prompt Design Principles

- Always include: domain, topic, difficulty level, exam context ("DP-600")
- For generation: include existing item IDs to suppress duplicates
- Temperature: `0.7` for generation, `0.3` for explanation rewrites
- Always request JSON output for generation

---

## 8. Data Model (Supabase)

Twenty-one migrations under `supabase/migrations/`, applied to the DP-600
project with versions `0001`–`0021` (`0021` swaps the domain constraint to the
DP-600 slugs). Abridged shape:

```sql

-- Question bank (public read; admin-only write)
questions (
  id uuid PRIMARY KEY,
  type text,           -- 'mcq' | 'code-review'
  domain text,         -- 'prepare-data' | 'model-data' | 'visualize-analyze' | 'manage-secure'
  topic text,          -- the Microsoft Learn module title
  difficulty int,      -- 1 (easy) to 3 (hard)
  source text,         -- 'bank' | 'ai-generated'
  reviewer_id text,    -- required when source = 'ai-generated'
  reviewed_at timestamptz,
  content jsonb,       -- shape enforced per type by CHECK
  content_hash text,
  tags text[],         -- module:<slug>, path:<id>, primary-path:<id>
  created_at timestamptz
)

profiles (              -- extends auth.users, auto-created by trigger
  id uuid PRIMARY KEY REFERENCES auth.users,
  display_name text, streak_days int, last_active date, level int
)

user_progress (
  id uuid PRIMARY KEY,
  user_id uuid REFERENCES profiles ON DELETE CASCADE,
  question_id uuid REFERENCES questions ON DELETE CASCADE,
  times_seen int, times_correct int,
  last_rating text,    -- 'correct' | 'almost' | 'missed'
  next_review date,    -- spaced repetition
  UNIQUE (user_id, question_id)
)

sessions (
  id uuid PRIMARY KEY,
  user_id uuid REFERENCES profiles ON DELETE CASCADE,
  mode text,           -- 'mcq' | 'code-review' | 'daily-review'
  topic text, score_pct float, duration_seconds int, completed_at timestamptz,
  question_count int, correct_count int
)

quiz_attempt_summaries  -- security_invoker view: attempts, best, latest per quiz
subscriptions (...)     -- Stripe plan state
admins (...)            -- gates /admin and question writes
webhook_events (...)    -- Stripe webhook idempotency
```

Every user-scoped table is protected by RLS keyed on `auth.uid()`. The
`questions` table is world-readable so guests can study without an account.

`last_rating` still admits `'almost'`, but no UI produces it since flashcard
self-rating was removed (§6.4). The column and the §9 branch are retained
rather than migrated away.

---

## 9. Spaced Repetition Logic

Simplified **SM-2**, implemented in `frontend/src/lib/spacing.ts`:

| Rating | Next Review |
|---|---|
| Correct | `3 × 2^(prior correct answers)` days — 3, 6, 12, 24… |
| Almost | Tomorrow (unreachable today, see §8) |
| Missed | Tomorrow; the interval streak resets |

- Items due for review surface first in any session
- "Daily Review" on the home screen shows what is due today

---

## 10. UX & Design

### 10.1 Design Principles

- **Mobile-first**: layouts designed for 375px width first, scaled up
- **Thumb-friendly**: primary actions in the bottom 60% of the screen
- **Dark mode default**: dark background, accent-forward
- **Progress visible always**: streak, XP, and session progress in view

### 10.2 Key Screens

| Screen | Key Elements |
|---|---|
| **Home / Dashboard** | Daily streak, XP bar, Daily Review hero, quick-start CTAs, bank size |
| **Mode Selector** | Mode cards with live available-item counts — Quiz only while Code Review is off |
| **Quiz Session** | Question + tappable options, optional timer ring, explanation panel |
| **Code Review Session** | Highlighted snippet, prompt, four options, explanation (hidden at launch) |
| **Results Screen** | Score, domain breakdown, XP earned |
| **Progress Dashboard** | Four-axis domain radar, streak calendar, focus areas |
| **History** | Past attempts per quiz with best and latest scores |
| **Admin** | Question CRUD with live schema validation |

### 10.3 Mobile Gestures

| Gesture | Action |
|---|---|
| Tap option | Select answer |
| Swipe up | Next question (after answering) |

Keyboard equivalents exist for every gesture.

---

## 11. Gamification

| Element | Description |
|---|---|
| **XP Points** | `10 × correct + 50` per completed session; the first (non-extended) Daily Review batch adds `+20` |
| **Daily Streak** | Days in a row with at least one session |
| **Level Badges** | Foundation → Practitioner → Analyst → Expert (§5.1) |
| **Domain Mastery** | Per-domain accuracy on the progress radar |

---

## 12. Question Bank Seed Plan

Target is **200 MCQ items**, weighted to the exam's domain weights
(`exams.config.json` → `questionTargets`):

| Domain | Weight | Target |
|---|---|---|
| `maintain-solution` | 25–30% | 55 |
| `prepare-data` | 45–50% | 90 |
| `semantic-models` | 25–30% | 55 |
| **Total** | | **200** |

Current state — the DP-600 database holds **no questions yet**.
`bank/knowledge/` is empty and ready for DP-600 module quizzes (one per Learn
module, 21 modules across the five learning paths), and
`supabase/seed/content/mcq.json` is an empty array. Launch needs roughly
30–50 items; the spaced-repetition loop feels rich from about 150.

Content is sourced from the official Microsoft Learn DP-600 study guide and
the five learning paths' module content, paraphrased rather than copied.

---

## 13. Development Phases

Phases 1–4 were delivered in the DP-700 app and carried over unchanged.
Feature-level specs live under `specs/`.

### Phase 1 — Foundation ✅

- [x] Supabase schema + seed (spec 001)
- [x] React app scaffold with routing (spec 002)
- [x] ~~Flashcard mode~~ (spec 004 — shipped, later removed; §6.4)
- [x] MCQ mode (spec 005)
- [x] Supabase Auth + guest migration (spec 003)

### Phase 2 — Core Game ✅

- [x] Code Review mode (spec 006) — replaced Product ID; switched off for the PL-300 and DP-600 launches
- [x] Timer for MCQ
- [x] Results screen with domain breakdown
- [x] User progress tracking, streak + XP

### Phase 3 — Content & Personalization ✅

- [x] Authoring scripts under `tools/author/` (spec 009)
- [x] Spaced repetition / Daily Review (spec 008)
- [x] Progress dashboard with radar (spec 007)
- [x] Admin question editor (spec 013)
- [x] Quiz history and attempt counts (spec 014)

### Phase 4 — Polish & Launch ✅

- [x] Dark mode + themes (spec 010)
- [x] PWA manifest + offline shell + install prompt (spec 010)
- [x] Pro tier + Stripe plumbing (spec 011)
- [x] Lighthouse gate ≥ 90 (spec 012)

### Phase 5 — PL-300 port and content ✅ (PL-300 repo)

Done in the `azure-pl-300` repo; this repo was forked from it.

### Phase 6 — DP-600 fork and content (current)

- [x] Fork the PL-300 codebase without its question bank
- [x] Port taxonomy (three DP-600 domains), branding, and storage namespace (`dp600game`)
- [x] Replace the importer's module map with the 21 DP-600 Learn modules
- [x] Provision Supabase (`ryzwrfsvipxuabrmjrts`) and Vercel (`azure-dp-600`)
- [ ] Write DP-600 module quizzes and seed the first 30–50 items
- [ ] Grow the bank toward the 200-item target, all three domains covered
- [ ] Decide whether to enable Code Review (SQL, KQL, PySpark already validate)

---

## 14. Success Metrics

| Metric | Target (3 months post-launch) |
|---|---|
| Daily Active Users | 500+ |
| Avg session length | 8–12 minutes |
| D7 retention | 30%+ |
| Quiz completion rate | 75%+ |
| User-reported exam pass rate | Track via optional survey |

---

## 15. Resolved Decisions

1. **Auth model**: **Guest mode with local storage.** Anyone can start
   immediately; progress lives in localStorage under the `pl300game.*`
   namespace. Optional magic-link sign-in migrates local progress into the
   profile at a session boundary.

2. **Pricing**: **Free + paid "Pro" cosmetic tier.** Free includes the full
   question bank and every study mode. Pro unlocks extra themes, advanced
   stats, and the exam-day countdown — non-essential features only. No paid
   feature blocks exam preparation.

3. **Microsoft icons**: **Moot.** The licensing question existed only for
   Product Identification mode, which was never built (§6.4). No Microsoft
   icon assets ship with the app.

4. **Localization**: **English only for v1.** No i18n framework; strings are
   inline.

5. **Accessibility**: **WCAG 2.1 AA on core flows.** "Core" = quiz,
   code review, daily review, sign-in, and guest-to-account migration.
   Settings, progress dashboard, and admin screens are best-effort. Keyboard
   equivalents for every gesture are mandatory app-wide. Lighthouse
   Accessibility ≥ 90 is the numerical gate.

6. **True/false items**: **Two-option MCQs, not a separate type.** The `mcq`
   schema requires only options A and B, so a true/false question needs no
   invented distractors and no new question type.

7. **Code Review at launch**: **Off.** DP-600 does test T-SQL, KQL, and
   PySpark, which the schema admits, but the bank has no snippets yet. The
   mode ships hidden behind `CODE_REVIEW_ENABLED` rather than with an empty
   bank.

---

*Spec 1.0 authored with Claude (Anthropic) before development kickoff. 2.0
rewritten 2026-08-06 to describe what shipped in the DP-700 app. 3.0
rewritten 2026-11-30 for the PL-300 port. 4.0 forked 2026-11-30 for DP-600.*

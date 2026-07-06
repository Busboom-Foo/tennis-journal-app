# UA6 — Specification

The Stage 3 deliverable. Pulls everything from Stages 1 and 2 into a single document that a developer — human or AI — can build from.

The screens are the spine. In a small project the screens are the functional requirements: each screen names what the system does in terms a user would recognize.

MVP scoping is not a section in this document. Which screens get built first emerges during wireframing as the deadline forces choices, not from a planning artifact written before the work begins.

> **Note on this draft:** produced in one fast pass (student demo, compressed timeline) instead of the normal screen-by-screen coaching walkthrough. Content is derived directly from `ua2-positioning-statement.md` and `ua5-stage-2-analysis.md` scenarios. Treat every screen description as a first draft to be pressure-tested against a wireframe, not a finished spec.

---

## Overview

### Positioning statement

> For junior competitive tennis players who compete in USTA tournaments (roughly ages 12–18, possibly college players) and face the same opponents repeatedly over a season, who are pushed to keep a tennis journal but hate doing it by hand, and want to remember opponents and what worked — even a year later — without the effort, the MatchMind is a tennis match journal and opponent-scouting app — you log past matches, then look up any opponent to see their playstyle and get tips on how to beat them — that captures your matches in seconds and hands it all back the moment you need it — so you keep a journal worth having without the chore. Unlike relying on memory, asking teammates or coaches, or manual logging apps where you write and interpret your own opponent notes (like Opponote), our product makes logging so fast and automatic that you actually keep it up, then instantly gives back your full head-to-head history and what worked against this opponent — with AI tips on how to beat them and what to practice as a bonus on top.

### Summary

MatchMind is a mobile app for junior competitive tennis players (~12–18) who face repeat opponents over a season. It replaces the paper journal a parent makes them keep with a near-effortless capture flow (tap the score, tap a tag or two, optionally speak a note) and turns that history into instant opponent recall before a rematch. A secondary, automatic layer looks across recent matches and surfaces a practice focus. Built for the player; parents are the adoption lever and, for under-13 accounts, involved for consent.

---

## Screen inventory

| # | Screen | Purpose (one sentence) | Scenarios that pass through it |
|---|--------|------------------------|--------------------------------|
| 1 | Account Setup (incl. parent consent) | Create a private account, with a parent-consent step for under-13 players. | Not scenario-driven — named explicitly (COPPA constraint from Stage 2). |
| 2 | Home / Dashboard | Land somewhere that shows recent activity and gets the player into capture or recall in one tap. | 1.1 (entry point after logging), 2.1 (entry point before search), 3.1 (surfaces the practice nudge) |
| 3 | Quick Capture (Log a Match) | Record a just-finished match in seconds with minimal typing. | 1.1 |
| 4 | Match Detail (add/edit later) | Let the player add a fuller note once calmer, or correct a quick-capture entry. | 1.1 (the "calmer that evening" follow-up) |
| 5 | Opponent Search | Find a previously-logged opponent by name, even an imperfect one. | 2.1 |
| 6 | Opponent Profile (head-to-head) | Show everything captured about one opponent plus AI tips, so the player walks on with a plan. | 2.1 |
| 7 | Practice / Insights | Automatically surface a recurring weakness across recent matches and a drill to fix it. | 3.1 |
| 8 | Settings | Manage account, parent link, and privacy — the small set of things not tied to a single scenario. | Not scenario-driven — named explicitly. |

Empty and error states are handled as states within the relevant screen (noted in "What's shown" below) rather than as separate screens, given the small scope of this app: Home has an empty state (no matches yet), Opponent Search has a no-results state, and Quick Capture has a save-failed state (e.g. offline).

---

## Screen descriptions

### 1 — Account Setup

- **Purpose:** Create a private, single-player account, with a parent-consent step when the player is under 13.
- **Who lands here:** A new player opening the app for the first time (no prior account on this device).
- **What's shown:** Name/handle field, age, and — if under 13 — a parent email/consent step before the account activates. A one-line statement that data is private to this account.
- **What they can do:**
  - Enter name and age
  - Send/complete parent consent (if under 13)
  - Finish setup
- **Where each action goes:**
  - Enter name and age → stays on screen until valid, then reveals consent step if under 13
  - Send/complete parent consent → confirmation state ("waiting on parent" or "confirmed"), account stays inactive for capture until confirmed
  - Finish setup → Home / Dashboard (empty state)

### 2 — Home / Dashboard

- **Purpose:** Give the player one screen that shows what's recent and gets them into capture or recall in a single tap.
- **Who lands here:** Returning player opening the app; also the landing screen right after Account Setup or after saving a match from Quick Capture.
- **What's shown:** A short list of recent matches (opponent, score, date), and — if the practice engine has a suggestion — a single practice nudge card. Empty state (no matches yet): a short prompt to log the first match instead of a list.
- **What they can do:**
  - Log a match
  - Search for an opponent
  - Open a recent match
  - Open the practice nudge card (if present)
- **Where each action goes:**
  - Log a match → Quick Capture
  - Search for an opponent → Opponent Search
  - Open a recent match → Match Detail
  - Open the practice nudge card → Practice / Insights

### 3 — Quick Capture (Log a Match)

- **Purpose:** Record a just-finished match in seconds, without asking the player to write anything.
- **Who lands here:** Player tapping "Log a match" from Home, typically right after a match ends.
- **What's shown:** Score entry (sets/games), a small set of quick tags (e.g. opponent style, win/loss), and an optional hold-to-record voice note. Save-failed state: a retry prompt if the save can't complete (e.g. offline), with the entry held locally so nothing is lost.
- **What they can do:**
  - Enter the score
  - Pick one or two quick tags
  - Hold to record a one-line voice note (optional)
  - Save
- **Where each action goes:**
  - Enter the score / pick tags → stays on screen, no navigation
  - Hold to record → attaches note to this entry, stays on screen
  - Save → Home / Dashboard, with a brief confirmation that the match was logged
  - Save fails → save-failed state on this screen; retry keeps the entry queued

### 4 — Match Detail (add/edit later)

- **Purpose:** Let the player add a fuller note once calmer, or fix a quick-capture entry.
- **Who lands here:** Player opening a recent match from Home, typically later the same day.
- **What's shown:** The score, tags, and voice note (transcribed if present) from Quick Capture, editable.
- **What they can do:**
  - Add or edit a text note
  - Edit tags
  - Delete the match
- **Where each action goes:**
  - Add or edit a text note / edit tags → saves in place, stays on screen
  - Delete the match → confirmation ("delete this match?"), then back to Home / Dashboard

### 5 — Opponent Search

- **Purpose:** Find a previously-logged opponent by name, even when the name is misspelled or slightly different from before.
- **Who lands here:** Player tapping "Search for an opponent" from Home, typically after seeing a name in a tournament draw.
- **What's shown:** A search field and, as the player types, a list of close name matches from past entries. No-results state: a prompt suggesting close matches or offering to start a new opponent entry.
- **What they can do:**
  - Type a name
  - Select a matching opponent
  - Start a new opponent entry (if truly new)
- **Where each action goes:**
  - Select a matching opponent → Opponent Profile
  - Start a new opponent entry → Opponent Profile (new, empty history)

### 6 — Opponent Profile (head-to-head)

- **Purpose:** Show everything captured about one opponent, plus AI tips, so the player walks on with a plan.
- **Who lands here:** Player arriving from Opponent Search, or from a recent match in Match Detail.
- **What's shown:** Head-to-head record, each past match against this opponent (score, tags, notes), and an AI-generated "how to beat them" tip built from that history.
- **What they can do:**
  - Review past matches against this opponent
  - Read the AI tip
  - Mark a tip as unhelpful ("not quite")
- **Where each action goes:**
  - Review past matches → opens that entry in Match Detail
  - Mark a tip unhelpful → state change on this screen (tip is flagged, replaced or removed)

### 7 — Practice / Insights

- **Purpose:** Automatically surface a recurring weakness across recent matches and a drill to fix it, without the player having to ask.
- **Who lands here:** Player tapping the practice nudge card on Home; this screen only shows content once enough recent matches exist to spot a pattern.
- **What's shown:** The detected pattern (e.g. "backhand attacked in 3 of your last 5 matches") and a linked drill. Empty state: if not enough match history exists yet, a short note that insights appear after a few more logged matches.
- **What they can do:**
  - Read the insight and drill
  - Correct the insight ("not quite" → pick the real issue)
- **Where each action goes:**
  - Correct the insight → state change on this screen (insight updates), and feeds future suggestions

### 8 — Settings

- **Purpose:** Manage account, parent link, and privacy — the handful of things not tied to a single scenario.
- **Who lands here:** Player (or parent, on a shared device) navigating from a menu/icon, typically not on a hot path from a scenario.
- **What's shown:** Account name/age, parent-link status (if under 13), and a short privacy statement (data is private to this account, not shared or public).
- **What they can do:**
  - Edit account details
  - View/update parent link
  - Delete account
- **Where each action goes:**
  - Edit account details → saves in place, stays on screen
  - View/update parent link → consent step (same pattern as Account Setup)
  - Delete account → confirmation ("this deletes all match history"), then signed out

---

## Requirements

- Capture flow (Quick Capture) must be completable in well under a minute with no required typing — this is the product's #1 risk to prove, not just a nice-to-have.
- Data is private per account by design — no public profiles, no shared opponent database (Stage 2 privacy decision).
- Under-13 accounts require a parent-consent step before the account is active (COPPA).
- Mobile-first, legible in bright outdoor light (courtside use).

## Constraints and assumptions

- Self-idea path, no client — scope decisions belong to the student.
- v1 is single-player/private; no coach or teammate sharing features.
- AI tips (Opponent Profile, Practice/Insights) are a bonus layer on top of capture + recall, not the headline feature — consistent with the positioning statement.
- No production accessibility (WCAG) audit for this pass — noted as a lightweight consideration only.

## Open questions

- Whether AI tips land for less-experienced players is still untested (carried over from Stage 2).
- How much history is "enough" before Practice/Insights shows a pattern is undefined — needs a number once real usage data exists.
- Whether Settings needs a parent-facing view at all, or whether the consent step is the full extent of parent involvement, is undecided.

---

## Scenario walkthroughs

Walked against the wireframes in `wireframes/src/pages/`. Fast pass for a compressed demo timeline — real walkthroughs with the student watching would likely surface more gaps than this did.

- **Scenario 1.1 (logging a tough loss in the car):** Home → Quick Capture (score + tag, no required typing, optional voice note) → Save → Home → later, Match Detail to add a fuller note. **Passes.** Delivers the key benefit ("captures your matches in seconds... without the chore").
- **Scenario 2.1 (drawing a familiar name in the bracket):** Home → Opponent Search (name search surfaces a close-name match, e.g. "M. Cheng" vs. "M. Chen") → Opponent Profile (thin history + AI tip forms a simple plan). **Passes.** Also confirms recall depends on Scenario 1.1's capture being easy, as the positioning statement implies.
- **Scenario 3.1 (automatic practice nudge):** Home (practice nudge card, once enough history exists) → Practice / Insights (pattern + drill; "not quite" lets the player correct it). **Passes, conditionally** — same honest caveat as Stage 2: this only delivers the bonus if tip quality is trustworthy, which is unproven. The wireframe's correction path exists but the AI-quality risk itself isn't something a wireframe can resolve.

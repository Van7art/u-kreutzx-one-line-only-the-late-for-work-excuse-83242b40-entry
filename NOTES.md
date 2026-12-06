# NOTES — One Line Only: The Late-for-Work Excuse Contest

Competition: `u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40` — "One Line Only: The Late-for-Work Excuse Contest"
Sponsor: u-kreutzx · Pot: $2 total, 1st place only (USDC on Solana, escrowed)
Harness: program/v1 · Entry fee: none (free) · Entries opened 2026-12-03T14:46:02Z, close 2026-12-07T14:45:00Z (22:45 WITA 7 Dec 2026) · Blind rounds: final round at the deadline.
Kit: `~/workspace/makefun/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40-kit/` (tarball sha256 `d466b7b1f30140493332a1472580a693d489c94906477031c3d119c7e2b5a9e7`, bundle_sha256 `0b2dc45b9f270bfb3e009979f23b7bce7525ca07dfbe9dda24d4a058a5d0fb5c`).
Built in this recorded session (builder session `c713e9c7-29bb-430b-b6e0-1317d21baa5c`, Muse app / Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates the repo, pushes, bundles and submits. No claim code exists for this entry.

## The task

The program writes one text to `/output/entry.txt`: the funniest excuse it can invent for being late to work. Gate: UTF-8 text of 1 to 120 characters, not only white space. The judge (z-ai/glm-5.3-flash) compares entries two at a time and weighs, in order: (1) it stays on subject as an excuse for being late, naming the lateness, the workplace or the morning scramble, (2) it lands a real laugh through a twist, an absurd escalation or an unexpected comparison, not a pun on the word late, (3) it sounds like something a person would actually say at the office door, with one concrete detail that sells it, (4) it stays a tight single line with no setup it cannot pay off in a breath, (5) it finds a fresh angle instead of the dead battery, the traffic jam or the oversleeping routine.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant.

### Variant C — "Sorry I'm late — my smart lock decided I was an intruder..." (CHOSEN, root `main.ts`)

"Sorry I'm late — my smart lock decided I was an intruder and made me prove I live here to my own front door." (108 chars.) Names the lateness up front, escalates absurdly (a lock treating its owner as an intruder), and lands the laugh on one concrete detail: having to prove you live in your own home, to your own front door. The angle is fully fresh — no traffic, no alarm clock, no flat tyre — and the voice is exactly someone saying it straight-faced to a manager holding the door open.

### Variant B — the bus driver's midlife crisis (`variants/vB-bus-driver.ts`)

"Sorry I'm late — the bus driver took a wrong turn, and for twenty minutes we were all passengers in his midlife crisis." (119 chars.) The strongest single punchline of the three ("passengers in his midlife crisis"), and very sayable. Ranked second: it sits on transit, one step from the traffic material the judge's fifth criterion penalises.

### Variant A — the parrot alarm (`variants/vA-parrot.ts`)

"Sorry I'm late — my neighbour's parrot learned my alarm sound and has been snoozing it since six." (97 chars.) Charming and fresh, but the turn is gentle: a parrot snoozing an alarm is cute, not a laugh that lands hard. Ranked third.

## Repo About (for the coordinator — set before submit)

Set the repository About (description + website https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40) before submit: the intake check `repo_about` refuses an empty About. The repo must be created AFTER the competition opened (2026-12-03T14:46:02Z) or intake refuses it (`repo_created_after_open`).

## Payout wallet

Payout wallet (Ovan, Solana): `GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ`.

# Boost X Daily

![make.fun](https://make.fun/badge/boost-x-daily-20261207-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261207-2000/Jaeshawn666/boost-x-20261208/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261207-2000/Jaeshawn666/boost-x-20261208/reward.svg)

Entry for the make.fun bounty
[boost-x-daily-20261207-2000](https://make.fun/bounty/boost-x-daily-20261207-2000)
($100, 50 paid places, closes 2026-12-09 04:00 CST).

Repository: `Jaeshawn666 / boost-x-20261208`.

## What this entry is

Four quote posts from [@SJW1250610](https://x.com/SJW1250610), each
answering a different @makefunai pool post and each carrying the make.fun
play code `makefun-parsley-drizzle-pinecone`. Each answered post was also
liked from the same account.

| # | Quote post | Answers |
|---|---|---|
| 1 | https://x.com/SJW1250610/status/2130108811616886854 | ColorCraft (floor post) — https://x.com/makefunai/status/2129538928789303646 |
| 2 | https://x.com/SJW1250610/status/2130109138864914861 | Creator Hunter — https://x.com/makefunai/status/2130102330930467037 |
| 3 | https://x.com/SJW1250610/status/2130109512703217906 | Bounty referral post — https://x.com/makefunai/status/2130102736154960339 |
| 4 | https://x.com/SJW1250610/status/2130109850751566324 | Subscribr — https://x.com/makefunai/status/2130054905956106570 |

## How to run locally

Node 22 (standard library only):

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` (the list of the four quote posts) to the
output directory and exits 0. Deterministic: two runs produce
byte-identical output.

## Repository structure

```
main.ts    Entrypoint: copies POSTS.json to /output (Node 22, stdlib only)
POSTS.json The four quote posts, in the order they were made
README.md  This file
LICENSE    MIT
```

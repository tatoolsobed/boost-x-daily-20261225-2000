# boost-x-daily-20261225-2000

[![make.fun · boost-x-daily-20261225-2000](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261225-2000/tatoolsobed/boost-x-daily-20261225-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261225-2000/tatoolsobed/boost-x-daily-20261225-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)

Entry for the Make.Fun Boost X daily bounty:
https://make.fun/bounty/boost-x-daily-20261225-2000

Referral code: `c2znqw98` — https://make.fun/?ref=c2znqw98

## What it does

`main.ts` (Node 22, only `node:fs` and `node:path`) reads `POSTS.json`
from the bot directory, validates that it contains a `posts` array of
1–4 X post URLs (`https://x.com/<handle>/status/<id>`, `twitter.com`
also accepted) with no duplicate status ids, then copies the file
byte-for-byte into the output directory. Any problem is reported on
stderr as `main.ts: <reason>` with exit code 1; success exits 0
silently.

## Run

```sh
MAKEFUN_BOT_DIR=/bot MAKEFUN_OUTPUT_DIR=/output node main.ts
```

- `MAKEFUN_BOT_DIR` — directory containing the input `POSTS.json`
  (default `/bot`).
- `MAKEFUN_OUTPUT_DIR` — directory the validated `POSTS.json` is
  copied to, created recursively if needed (default `/output`).

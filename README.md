# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/FeynmanXie/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/FeynmanXie/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

Nine entries land in nine seconds. In a fictional $100 micro-game competition, a one-button game called **One More Jump** takes the lead just before the board locks.

The separately rendered video goes on X. The Node program validates the public post URL in POST.json and writes the original bytes to the grader's output directory. It needs Node 22.18 or later, has no dependencies, and makes no network calls.

## Run it

Once POST.json contains the published post's URL:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cmp POST.json out/POST.json
```

Until then, the kit's placeholder URL is intentionally rejected.

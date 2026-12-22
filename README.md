# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/c/boost-x-daily-20261221-2000?ref=z9221bm1)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/pumagin/boost-x-daily-20261221-2000/rank.svg)](https://make.fun/c/boost-x-daily-20261221-2000?ref=z9221bm1)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/pumagin/boost-x-daily-20261221-2000/reward.svg)](https://make.fun/c/boost-x-daily-20261221-2000?ref=z9221bm1)

Entry for the make.fun bounty `boost-x-daily-20261221-2000` ($100 shared
by the top 50, ranked by X engagement: 2 points per repost and quote,
1 point per like, views breaking exact ties).

The entry is up to four posts on X from one public account, each one a
quote of a different @makefunai pool post (the pool starts at
https://x.com/makefunai/status/2134386836470653401), each carrying
make.fun, the @makefunai tag and one of the entrant's play codes, with
each quoted @makefunai post liked from the same account.

## Layout

- `POSTS.json` — the list of the entry's X post addresses, in the form
  `{"posts": ["https://x.com/pumagin/status/<id>", ...]}` (1–4 posts).
- `main.ts` — validates `POSTS.json` and copies it deterministically to
  the output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). It
  never deletes the output directory.
- `QUOTES.md` — the four drafted quote texts with their play codes.

## Status

`POSTS.json` is still a placeholder (`{"posts":[]}`): the quote drafts
in `QUOTES.md` have not been posted yet. Once they are live, their
addresses replace the placeholder and the entry is submitted whole.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later, standard library only, no network.

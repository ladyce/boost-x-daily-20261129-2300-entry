# boost-x-daily-20261129-2300

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
($121, top 50 share). Four quote posts by @CepptyF, each quoting a
different @makefunai pool post, all carrying the play code
`makefun-puffin-mulberry-robot` in their own words.

## Posts (in POSTS.json)

1. https://x.com/CepptyF/status/2127188623317664123 — quotes 2127165006102057234 (best game)
2. https://x.com/CepptyF/status/2127189311363956853 — quotes 2127164702958498053 (Suika)
3. https://x.com/CepptyF/status/2127454816855371963 — quotes 2127104272399556754 (TikTok ads)
4. https://x.com/CepptyF/status/2127455674913448026 — quotes 2127104047454748981 (Fastlane)

## Program

`main.ts` (Node 22, standard library only) validates `POSTS.json`
(1–4 posts, valid X status URLs, one account, no repeats) and copies it
to the output directory. Nothing it writes is scored.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints one deterministic summary line and exits 0.

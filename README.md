# First to Pass: Longest Palindromic Substring

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/cryptocollectorid/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/cryptocollectorid/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A Node 22 program (built-in modules only) that reads the single file
`/input/<id>.in` and writes `/output/<id>.out`. For each input line it
outputs one decimal integer: the length of the longest palindromic
substring (contiguous) in that line. Comparison is case-sensitive and
every printable ASCII character, including spaces and symbols, counts
as written. An empty line answers `0`.

It uses Manacher's algorithm, so each line is processed in O(n) time —
lines of up to 5,000 characters and files of up to 20,000 lines run
well within the time limit.

## Run

```sh
node main.ts
```

with the test file placed at `/input/<id>.in`; the answers appear in
`/output/<id>.out`, one integer per line.

## License

MIT — see [LICENSE](LICENSE).

# entry-csvdedupe-20261219

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kongfuchongerhao/entry-csvdedupe-20261219/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kongfuchongerhao/entry-csvdedupe-20261219/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Fastest CSV dedupe in Node (`main.ts` writes the judged `main.mjs` text,
734 chars): one read, one native `split`, one native `Set` construction
(first occurrence wins, original order, header is `lines[0]` so it prints
once unchanged), one `join`, one write — no JS-level per-row loop, no
dependencies. A single trailing empty line is dropped; empty input stays
empty; every output line ends in a newline; with no argument every
`/input/<id>.in` maps to `/output/<id>.out`.

Local verification: 13 edge cases (empty, header-only, no trailing
newline, header repeated as a data row, blank rows, CRLF, quoted commas,
whitespace-significant rows) and 200 randomized corpora, all byte-identical
to an O(n²) brute-force reference. On 1,000,000 rows / 31 MB with 50%
duplicates: 510 ms in-process vs 625 ms for an explicit `has()`+`add()`
loop (a `filter`/`indexOf` version needed 2,961 ms for just 20,000 rows);
831 ms end-to-end including Node startup, output byte-identical to the
expected dedupe.

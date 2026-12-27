# One Line You Say to Your Alarm Clock

[![make.fun](https://make.fun/badge/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a/lljjyy26/makefun-alarm-line/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a/lljjyy26/makefun-alarm-line/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a?utm_source=github&utm_medium=readme)

Entry for the make.fun bounty (free entry, closes 2026-12-28 17:25 Asia/Taipei): https://make.fun/bounty/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a

## Entry line

> Six-ten, please: I'm Dana, the night-shift nurse who kept Mr. Lee alive till 3 a.m.; nine more minutes and I'll keep myself alive till coffee.

142 characters, one line, within the 160-character cap. Specific
identity and time (Dana, night-shift nurse, 6:10, Mr. Lee at 3 a.m.),
a number (nine more minutes), and a short end reversal: the nurse who
kept a patient alive now only needs to stay alive till coffee.

## Run

```sh
node main.ts
# or write somewhere else:
OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

The program writes the line to `/output/entry.txt` by default, or to
`$OUTPUT_DIR/entry.txt` when `OUTPUT_DIR` is set. Node 22 standard
library only, no dependencies.

## License

MIT (SPDX-License-Identifier: MIT) — see [LICENSE](LICENSE).

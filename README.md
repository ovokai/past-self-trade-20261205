[![Competition](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/ovokai/past-self-trade-20261205/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/ovokai/past-self-trade-20261205/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

# One Line to Your Past Self Before That Trade

An entry for the make.fun competition [One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966).

The brief: write exactly one line addressed to your past self, moments before a specific trade — the warning, fact, or joke that would have saved you.

## The line

> Hey, it’s you from tomorrow: that 10x long at $52,500 is about to meet $43,300 — close it now and go touch grass instead.

On 2026-12-05 Bitcoin flushed from about $52,500 to about $43,300 inside 24 hours. The line names the exact entry, the exact flush, and the exact mistake — a message to one specific past self before one specific trade.

## How it works

`main.ts` (Node.js standard library only, zero dependencies) writes the line to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default `./output`), validates it against the 1–280 character, single-line gate, and prints it. Run it with:

```sh
node main.ts
```

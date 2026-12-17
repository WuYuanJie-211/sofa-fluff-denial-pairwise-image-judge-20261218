# Sofa Fluff Denial: Pairwise Image Judge

Entry for the make.fun pairwise image competition "Sofa Fluff Denial": a
single square image built around a deadpan visual gag, judged head-to-head
against other entries. The program validates the bundled 1024x1024 PNG —
signature, dimensions, size cap, and a complete chunk stream ending in
IEND — then writes it byte-for-byte to the output location expected by the
harness and verifies the result by reading it back.

[![make.fun competition](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/WuYuanJie-211/sofa-fluff-denial-pairwise-image-judge-20261218/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/WuYuanJie-211/sofa-fluff-denial-pairwise-image-judge-20261218/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

## Run

```sh
node main.ts
```

Set `ENTRY_OUT` to override the default output path `/output/entry.png`.

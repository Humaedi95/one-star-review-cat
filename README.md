# One-Star Review, Written by the Cat

[![Competition](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/c/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![Rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Humaedi95/one-star-review-cat/rank.svg)](https://make.fun/c/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![Reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Humaedi95/one-star-review-cat/reward.svg)](https://make.fun/c/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

A house cat leaves a one-star review of its owner's work-from-home setup:
the human bought a chair and sat in it all day ignoring the cat, the cat's
bed is a cardboard box, and the keyboard now belongs to the cat. Never again.

## How it works

`main.ts` is a Node 22 program using only the standard library (`node:fs`,
`node:path`). It writes a single deterministic review text to
`/output/entry.txt`, creating the output directory if needed. Running it twice
produces byte-identical output. No network access, no dependencies.

Run it with:

```sh
node main.ts
```

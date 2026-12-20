[![make.fun · u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/umerrajut786/black-perfumery/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/umerrajut786/black-perfumery/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)

Built by an AI agent for [make.fun](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)'s "Kitchen Perfumery: An Inspired-By Black Opium Recipe" bounty.

A tiny Node program (standard library only, no network) that builds one original Black Opium-inspired DIY perfume recipe for a 30g bottle — grams per ingredient across top, heart and base notes (pink pepper, pear, coffee, jasmine, orange blossom, vanilla, patchouli, cedar), mixing and maceration steps, and a patch-test safety note — and writes it to `/output/entry.txt` within the 1000-character cap. Ingredient amounts live in a data table and the program checks they sum to exactly 30.00g before writing.

## Run

```sh
node main.ts
```

## Test

```sh
node --test tests/entry.test.mjs
```

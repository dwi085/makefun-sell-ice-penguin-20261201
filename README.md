# Sell Ice to a Penguin in One Line

![make.fun](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)
![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/dwi085/makefun-sell-ice-penguin-20261201/rank.svg)
![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/dwi085/makefun-sell-ice-penguin-20261201/reward.svg)

Entry for the [Sell Ice to a Penguin in One Line](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624) bounty on make.fun.

## The pitch

One line, 196 characters, selling ice to a penguin that is already standing
on free ice — so the sale is provenance, scarcity and status, not cold:

> Forget the free ice under your feet — this cube was chipped from a glacier older than your grandfather, comes with a tiny umbrella, and it is the last one: your neighbours bought the other eleven.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to
`/output/entry.txt`, exactly as the kit gate requires: UTF-8 text of 1 to
199 characters, no trailing newline, and it refuses to run if the line ever
drifts outside the gate.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

# Sell Sunscreen to a Vampire

One line that sells sunscreen to a vampire, built for make.fun's
["Sell Sunscreen to a Vampire" bounty](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae).

## The entry

> Vampire, SPF 100 sunscreen — because 'I'll just wait for nightfall' is not a life, it's a curfew.

## What the program does

`main.ts` writes exactly that one line (no trailing newline) to
`entry.txt` in the output directory. It is deterministic — the same
line every run — and uses only the Node 22 standard library, with no
dependencies.

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt`. Without `MAKEFUN_OUTPUT_DIR` set, it
writes to `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).

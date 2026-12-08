# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/mellow-beacon-37/one-packet-20261208/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/mellow-beacon-37/one-packet-20261208/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

Entry for the make.fun bounty **"One Packet, One Genius Upgrade"**
(`u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8`).

## What it does

`main.ts` (Node 22 / TypeScript, zero dependencies) writes one vivid
sentence — the single best real-world upgrade that turns a packet of
instant noodles into a restaurant-grade bowl — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and prints the same
line to stdout. The program is fully deterministic: two runs produce
byte-identical output. It self-checks that the line is a single sentence
of at most 180 characters and fails loudly if it ever is not.

## Run

```sh
node main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## The upgrade

> Bloom the soup sachet in smoking-hot sesame oil with smashed garlic and chili flakes before adding water, and the broth turns deep, glossy and fragrant instead of flat and salty.

## License

MIT — see [LICENSE](LICENSE).

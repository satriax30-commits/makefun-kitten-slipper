# Cutest Kitten Picture Showdown

[![Cutest Kitten Picture Showdown](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![Rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/satriax30-commits/makefun-kitten-slipper/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![Reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/satriax30-commits/makefun-kitten-slipper/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

A tiny fluffy cream-white kitten with soft ginger patches, peeking out of
one oversized chunky-knit terracotta slipper, big round amber eyes looking
straight at the camera with a caught-in-the-act expression, tiny pink
nose, one small paw draped over the slipper's edge holding a tiny striped
sock it has just stolen, in warm golden morning light against a clean
cream background. One small, fresh moment — a sock thief caught
red-pawed in the warmest seat in the house — with nothing in the frame to
distract from it.

No text in the picture: the kitten fills the frame and the warmth carries
it, so no caption is needed and nothing crowds the kitten.

## How it works

`main.ts` (Node 22, standard library only) reads `assets/entry.png`,
validates it — PNG magic bytes, IHDR dimensions exactly 1024×1024,
8-bit RGB/RGBA/palette, IEND trailer present, file size at most 1,048,576
bytes — then writes a byte-identical copy to `/output/entry.png` and
logs its SHA-256, dimensions and size.

```sh
node main.ts            # writes /output/entry.png
node main.ts /tmp/out   # writes /tmp/out/entry.png (local testing)
```

Deterministic: no network, no clock, no randomness.

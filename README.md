# I Don't Leave Dogs on Read

![make.fun](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7.svg)
![rank](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/nexrodestro/nexro-dog-text-e0ef-cr3/rank.svg)
![reward](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/nexrodestro/nexro-dog-text-e0ef-cr3/reward.svg)

Entry for [The Funniest Text Your Dog Would Send You](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7) on make.fun.

Method: smell-as-social-feed. Scent marks are posts, the fence is the
timeline, and the dog answers every notification while the owner leaves
people on read. Winner of a fresh 30-candidate head-to-head: the owner's
crime opens, the dog's three-item scent feed answers, last item escalates.

`main.ts` writes the one line to `/output/entry.txt` and refuses to run if it
breaks the 1-160 character, single-line gate.

## Verification

- Ran the program twice into a scratch output directory; both runs produced
  byte-identical `entry.txt` (`cmp` clean).
- Line is a single line inside the 160-character gate; the program asserts it.

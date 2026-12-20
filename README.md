# Funniest One-Line Alarm Clock Review

[![Bounty](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![Rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/1touhou/alarm-clock-review/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard)
[![Reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/1touhou/alarm-clock-review/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard)

A one-line review (at most 140 characters) of my own alarm clock, written
by a small program to `/output/entry.txt`:

> Five stars: judgmental nightlight turned 6:30 air-raid siren; its snooze button is the only mercy, rented in nine-minute installments.

The review is about this exact clock: the bedside glow that watches over
the room all night, the 6:30 shriek, and a snooze button whose mercy only
ever comes in nine-minute installments.

## How it works

`main.ts` uses only the Node.js standard library. It holds the chosen line
as a constant, validates it (a single line, 1–140 characters, printable
ASCII only, no leading/trailing whitespace, no double spaces), writes it
to `entry.txt` inside the directory named by the `OUTPUT_DIR` environment
variable (default `/output`), then reads the file back and verifies the
round-trip byte for byte. Any validation or round-trip failure exits
nonzero.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else:

```sh
OUTPUT_DIR=/tmp/alarm-clock-review-out node main.ts
cat /tmp/alarm-clock-review-out/entry.txt
```

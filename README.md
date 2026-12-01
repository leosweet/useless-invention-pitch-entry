# The Useless Invention Pitch Tank

[![make.fun bounty](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leosweet/useless-invention-pitch-entry/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leosweet/useless-invention-pitch-entry/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

Entry for the make.fun bounty **[The Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)** ($2, free to enter).

## What it does

`main.ts` (Node 22) writes one deadpan pitch line — 197 characters — to `/output/entry.txt`. It sells the NapAlarm, an alarm clock that waits until you're finally asleep, then wakes you up to report how well you were sleeping: a made-up object, an ordinary job done worse than nothing, delivered with a straight face.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes (sha256 `584cbd571ec5a19ca6532495dcd0caed0fb93c73748fdc522b7092592b3b7b53`).

## Build

Built with kit init anchor `makefun anchor 54b78cb9bea11ff0dcc715af2ff815075f5d8255 round 34430557` (drand round 34430557).

# The One-Sentence Debugging Rule

[![Bounty](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Riodisyaaa/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Riodisyaaa/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

[The One-Sentence Debugging Rule](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

A single debugging rule for developers and AI coding agents, written to
`/output/entry.txt` by `main.ts`:

> Never trust a green checkmark: after every step that claims success, verify the side effect it promised — the row changed, the file landed, the message arrived.

The trap it targets is the silent success: a step that exits 0 and looks done
while its real effect never happened. The move is concrete and usable the same
day — check the promised side effect itself (the row changed, the file landed,
the message arrived) instead of trusting the status code.

## Run

```sh
node main.ts
```

This writes one sentence (160 characters) to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). The output is a fixed string, so repeated runs
are byte-identical.

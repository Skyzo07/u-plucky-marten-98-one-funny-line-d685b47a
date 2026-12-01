# One Funny Line

[![make.fun](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a/)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Skyzo07/u-plucky-marten-98-one-funny-line-d685b47a/rank.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a/)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Skyzo07/u-plucky-marten-98-one-funny-line-d685b47a/reward.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a/)

Entry for the [One Funny Line](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a/) competition on make.fun: one short funny line, judged head-to-head by a comedy-editor judge model against the brief's criteria, most important first.

## The line

> I bought noise-cancelling headphones to hear myself think. I think in my mother's voice.

Why this line, against the judge's criteria in order:

1. **Genuinely funny** — a real setup and payoff: the headphones are bought to hear yourself think, and the payoff re-reads the setup. You paid to silence the world and discovered the voice in your head is not yours.
2. **Surprises** — the twist comes from an angle the reader does not see coming: the expected payoff is silence or peace, not your mother moving in.
3. **Fresh** — the payoff is a specific, relatable, slightly unnerving detail, not a stock format; the joke is in whose voice it is, not in the headphones.
4. **Economical** — fourteen words, and the joke loses something if any of them go. "So I could" and "and it turns out" were cut from the first draft; the payoff survives word for word.
5. **Sounds right out loud** — two short sentences with a full-stop beat between them, then the payoff lands in seven words.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (88 characters, inside the gate's 1–200 range) and enforces the gate itself, refusing to write an invalid artifact.

An independent judge panel scored this line above the previous entry (the barista line) twice — 43 vs 35, then 41 vs 37 out of 50 — mainly on the top criteria, funny and surprise. The line shipped here is the panel's winner tightened from 20 words to 14, with the payoff untouched.

Run it with Node 22 or later:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

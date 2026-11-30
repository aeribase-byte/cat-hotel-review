# Cat Hotel Review: One Line, No Mercy

Entry for the make.fun bounty
`u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6` by @aeribyte.

The program writes one line — a cat's hotel review of its human — to
`/output/entry.txt`.

The line, in `main.ts`:

> Food: same kibble, no menu. Bed: warm till staff stole it. Service: slow, lap suite five stars. Would return — I live here.

Why this line should win: it is a real hotel review in a cat's voice, rating
the food, the bed and the service in one breath, with the human cast as the
hotel staff. The angle is fresh — no knocked-over glass, no 3am feeding, no
cardboard box: the joke is the stolen warm bed, the five-star lap suite, and
the punchline that the guest can never leave because it lives there. Every
word sets up the laugh and nothing pads.

## Verification

- `node main.ts` writes the line to `/output/entry.txt` (123 chars, gate 1–159).
- Verified: valid UTF-8, non-blank, within the gate. Kit check passes except
  the transcript gate, which is checked at submission.

# five-by-six

A Wordle-style word-guessing game: guess a secret 5-letter word in 6 tries. Each guess is scored letter by letter — correct position, present but misplaced, or absent — and a new answer is selected deterministically each day.

Built with React 19, TypeScript, and Vite.

## Status

The game is fully playable — `App.tsx` wires the game logic up to a board, an on-screen and physical keyboard, and win/loss messaging.

Check it out [here](https://rossfletcher19.github.io/five-by-six/).

![Five by Six](./src/assets/fiveBySix1.png)

## Getting started

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check (`tsc -b`) and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run Oxlint
- `npm test` — run the Vitest test suite
- `npm run test:ui` — run Vitest with the interactive UI

## How it works

- `src/lib/gameLogic.ts` — scores a guess against the answer, correctly handling duplicate letters (e.g. guessing "SORRY" against answer "CRANE" marks only one R as present, since CRANE has just one).
- `src/lib/wordSelector.ts` — picks the word of the day deterministically from `src/data/answers.ts`, based on the current UTC calendar date, so everyone playing on the same day gets the same word.
- `src/data/words.ts` — the larger dictionary used to validate which 5-letter words are accepted as guesses.

export type LetterState = 'correct' | 'present' | 'absent' | 'empty'

export interface EvaluatedLetter {
  letter: string
  state: LetterState
}

// A guess result is just an array of 5 evaluated letters
export type GuessResult = EvaluatedLetter[]

export interface GameState {
  answer: string
  guesses: GuessResult[]
  currentGuess: string
  gameStatus: 'playing' | 'won' | 'lost'
  maxGuesses: number
  error: string | null
}

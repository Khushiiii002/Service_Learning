// story: e01s01
export interface LetterEntry {
  character: string;
  traceCount: number;
}

export interface AlphabetWritingPracticeTemplate {
  id: string;
  name: string;
  defaultLetters: LetterEntry[];
  defaultFontSize: number;
  lineSpacing: number;
}

export const alphabetWritingPracticeTemplate: AlphabetWritingPracticeTemplate = {
  id: 'alphabet-writing-practice',
  name: 'Alphabet Writing Practice',
  defaultLetters: [
    { character: 'A', traceCount: 3 },
    { character: 'B', traceCount: 3 },
    { character: 'C', traceCount: 3 },
    { character: 'D', traceCount: 3 },
    { character: 'E', traceCount: 3 },
  ],
  defaultFontSize: 32,
  lineSpacing: 64,
};

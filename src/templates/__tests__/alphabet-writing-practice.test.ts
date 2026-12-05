// story: e01s01
import { alphabetWritingPracticeTemplate } from '../alphabet-writing-practice';

describe('alphabetWritingPracticeTemplate', () => {
  it('has id, name, and default letters', () => {
    expect(alphabetWritingPracticeTemplate.id).toBe('alphabet-writing-practice');
    expect(alphabetWritingPracticeTemplate.name).toBe('Alphabet Writing Practice');
    expect(Array.isArray(alphabetWritingPracticeTemplate.defaultLetters)).toBe(true);
    expect(alphabetWritingPracticeTemplate.defaultLetters.length).toBeGreaterThan(0);
  });

  it('each letter entry has character and trace count', () => {
    for (const entry of alphabetWritingPracticeTemplate.defaultLetters) {
      expect(typeof entry.character).toBe('string');
      expect(entry.character.length).toBe(1);
      expect(typeof entry.traceCount).toBe('number');
      expect(entry.traceCount).toBeGreaterThan(0);
    }
  });

  it('has default font size and line spacing', () => {
    expect(typeof alphabetWritingPracticeTemplate.defaultFontSize).toBe('number');
    expect(typeof alphabetWritingPracticeTemplate.lineSpacing).toBe('number');
  });
});

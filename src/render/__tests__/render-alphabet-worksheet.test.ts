// story: e01s01
import { renderAlphabetWorksheet } from '../render-alphabet-worksheet';
import { alphabetWritingPracticeTemplate } from '../../templates/alphabet-writing-practice';

describe('renderAlphabetWorksheet', () => {
  it('produces HTML containing the template title', () => {
    const html = renderAlphabetWorksheet(alphabetWritingPracticeTemplate);
    expect(html).toContain(alphabetWritingPracticeTemplate.name);
  });

  it('renders one trace line per default letter', () => {
    const html = renderAlphabetWorksheet(alphabetWritingPracticeTemplate);
    const traceCount = (html.match(/<div class="trace-line">/g) || []).length;
    expect(traceCount).toBe(alphabetWritingPracticeTemplate.defaultLetters.length);
  });

  it('includes each letter character in the HTML', () => {
    const html = renderAlphabetWorksheet(alphabetWritingPracticeTemplate);
    for (const entry of alphabetWritingPracticeTemplate.defaultLetters) {
      expect(html).toContain(entry.character);
    }
  });

  it('returns a non-empty string', () => {
    const html = renderAlphabetWorksheet(alphabetWritingPracticeTemplate);
    expect(typeof html).toBe('string');
    expect(html.length).toBeGreaterThan(0);
  });
});

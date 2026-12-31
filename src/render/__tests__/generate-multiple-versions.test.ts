// story: e01s04
// story: e02s04
import { renderAlphabetWorksheet } from '../render-alphabet-worksheet';
import { renderMatchTheFollowing } from '../render-match-the-following';
import { renderWhichIsBigger } from '../render-which-is-bigger';
import { matchTheFollowingTemplate } from '../../templates/match-the-following';
import { whichIsBiggerTemplate } from '../../templates/which-is-bigger';
import { generateMultipleVersions } from '../generate-multiple-versions';
import { alphabetWritingPracticeTemplate } from '../../templates/alphabet-writing-practice';

describe('generateMultipleVersions', () => {
  const letters = [
    { character: 'Z', traceCount: 1 },
    { character: 'Q', traceCount: 4 },
    { character: 'Z', traceCount: 2 },
  ];
  const alphabet = { ...alphabetWritingPracticeTemplate, defaultLetters: letters };

  it('renders a single worksheet in teacher order, even with a seed', () => {
    expect(generateMultipleVersions(alphabet, 1, 42)).toEqual([renderAlphabetWorksheet(alphabet)]);
  });

  it('reproduces the same shuffle across runners and keeps trace counts with duplicate letters', () => {
    const original = renderAlphabetWorksheet(alphabet);
    const pages = generateMultipleVersions(alphabet, 3, 42);
    expect(pages).toEqual([[2, 0, 1], [0, 1, 2], [2, 1, 0]].map(order =>
      renderAlphabetWorksheet({ ...alphabet, defaultLetters: order.map(i => letters[i]) }),
    ));
    expect(pages).toEqual(generateMultipleVersions(alphabet, 3, 42));
    expect(pages).not.toEqual(generateMultipleVersions(alphabet, 3, 0));
    expect(renderAlphabetWorksheet(alphabet)).toBe(original);
  });

  it('keeps matching prompts fixed and shuffles only the answers', () => {
    const defaultPairs = [
      { left: 'sun', right: 'day' }, { left: 'moon', right: 'night' },
      { left: 'ice', right: 'cold' },
    ];
    const match = { ...matchTheFollowingTemplate, defaultPairs };
    expect(generateMultipleVersions(match, 2, 42)).toEqual([
      renderMatchTheFollowing({ ...match, defaultPairs: defaultPairs.map((pair, i) => ({
        ...pair, right: ['cold', 'day', 'night'][i],
      })) }),
      renderMatchTheFollowing(match),
    ]);
  });

  it('moves complete comparisons together', () => {
    const defaultComparisons = [
      { valueA: '7', valueB: '9' }, { valueA: '18', valueB: '11' },
      { valueA: '0', valueB: '2' },
    ];
    const bigger = { ...whichIsBiggerTemplate, defaultComparisons };
    expect(generateMultipleVersions(bigger, 2, 42)).toEqual([
      renderWhichIsBigger({ ...bigger, defaultComparisons: [2, 0, 1].map(i => defaultComparisons[i]) }),
      renderWhichIsBigger(bigger),
    ]);
  });

  it('handles empty, single and identical entries without retrying', () => {
    for (const defaultLetters of [[], [letters[0]], [letters[0], letters[0]]]) {
      const template = { ...alphabet, defaultLetters };
      const page = renderAlphabetWorksheet(template);
      expect(generateMultipleVersions(template, 2)).toEqual([page, page]);
    }
  });

  it('produces the requested number of versions', () => {
    const versions = generateMultipleVersions(alphabetWritingPracticeTemplate, 3);
    expect(versions.length).toBe(3);
  });

  it('each version is a valid worksheet HTML string', () => {
    const versions = generateMultipleVersions(alphabetWritingPracticeTemplate, 2);
    for (const html of versions) {
      expect(typeof html).toBe('string');
      expect(html.length).toBeGreaterThan(0);
      expect(html).toContain(alphabetWritingPracticeTemplate.name);
    }
  });

  it('produces different content across versions when count > 1', () => {
    const versions = generateMultipleVersions(alphabetWritingPracticeTemplate, 5);
    const unique = new Set(versions);
    expect(unique.size).toBeGreaterThan(1);
  });

  it('returns at least one version when count is 1', () => {
    const versions = generateMultipleVersions(alphabetWritingPracticeTemplate, 1);
    expect(versions.length).toBe(1);
  });
});

// story: e01s04
import { generateMultipleVersions } from '../generate-multiple-versions';
import { alphabetWritingPracticeTemplate } from '../../templates/alphabet-writing-practice';

describe('generateMultipleVersions', () => {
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

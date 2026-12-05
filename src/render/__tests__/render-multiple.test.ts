// story: e01s04
import { renderMultipleVersionsHtml } from '../render-multiple';
import { renderAlphabetWorksheet } from '../render-alphabet-worksheet';
import { renderMatchTheFollowing } from '../render-match-the-following';
import { alphabetWritingPracticeTemplate } from '../../templates/alphabet-writing-practice';
import { matchTheFollowingTemplate } from '../../templates/match-the-following';

describe('renderMultipleVersionsHtml', () => {
  const alphabet = renderAlphabetWorksheet(alphabetWritingPracticeTemplate);
  const match = renderMatchTheFollowing(matchTheFollowingTemplate);

  it('combines pages into one printable document', () => {
    const html = renderMultipleVersionsHtml([alphabet, match]);
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('page-break-after');
    expect((html.match(/<section/g) || []).length).toBe(2);
  });

  it('keeps each page body content', () => {
    const html = renderMultipleVersionsHtml([alphabet, match]);
    expect(html).toContain(alphabetWritingPracticeTemplate.defaultLetters[0].character);
    expect(html).toContain(matchTheFollowingTemplate.defaultPairs[0].left);
  });

  it('returns a single section for one page', () => {
    const html = renderMultipleVersionsHtml([alphabet]);
    expect((html.match(/<section/g) || []).length).toBe(1);
  });
});

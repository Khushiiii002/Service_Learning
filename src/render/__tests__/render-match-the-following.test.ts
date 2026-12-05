// story: e01s02
import { renderMatchTheFollowing } from '../render-match-the-following';
import { matchTheFollowingTemplate } from '../../templates/match-the-following';

describe('renderMatchTheFollowing', () => {
  it('produces HTML containing the template title', () => {
    const html = renderMatchTheFollowing(matchTheFollowingTemplate);
    expect(html).toContain(matchTheFollowingTemplate.name);
  });

  it('renders one pair row per default pair', () => {
    const html = renderMatchTheFollowing(matchTheFollowingTemplate);
    const rowCount = (html.match(/<div class="pair-row">/g) || []).length;
    expect(rowCount).toBe(matchTheFollowingTemplate.defaultPairs.length);
  });

  it('includes each left and right value in the HTML', () => {
    const html = renderMatchTheFollowing(matchTheFollowingTemplate);
    for (const pair of matchTheFollowingTemplate.defaultPairs) {
      expect(html).toContain(pair.left);
      expect(html).toContain(pair.right);
    }
  });

  it('returns a non-empty string', () => {
    const html = renderMatchTheFollowing(matchTheFollowingTemplate);
    expect(typeof html).toBe('string');
    expect(html.length).toBeGreaterThan(0);
  });
});

// story: e01s02
import { matchTheFollowingTemplate } from '../match-the-following';

describe('matchTheFollowingTemplate', () => {
  it('has id, name, and default pairs', () => {
    expect(matchTheFollowingTemplate.id).toBe('match-the-following');
    expect(matchTheFollowingTemplate.name).toBe('Match the Following');
    expect(Array.isArray(matchTheFollowingTemplate.defaultPairs)).toBe(true);
    expect(matchTheFollowingTemplate.defaultPairs.length).toBeGreaterThan(0);
  });

  it('each pair has left and right values', () => {
    for (const pair of matchTheFollowingTemplate.defaultPairs) {
      expect(typeof pair.left).toBe('string');
      expect(pair.left.length).toBeGreaterThan(0);
      expect(typeof pair.right).toBe('string');
      expect(pair.right.length).toBeGreaterThan(0);
    }
  });

  it('has default font size', () => {
    expect(typeof matchTheFollowingTemplate.defaultFontSize).toBe('number');
    expect(matchTheFollowingTemplate.defaultFontSize).toBeGreaterThan(0);
  });
});

// story: e01s03
import { whichIsBiggerTemplate } from '../which-is-bigger';

describe('whichIsBiggerTemplate', () => {
  it('has id, name, and default comparisons', () => {
    expect(whichIsBiggerTemplate.id).toBe('which-is-bigger');
    expect(whichIsBiggerTemplate.name).toBe('Which Is Bigger');
    expect(Array.isArray(whichIsBiggerTemplate.defaultComparisons)).toBe(true);
    expect(whichIsBiggerTemplate.defaultComparisons.length).toBeGreaterThan(0);
  });

  it('each comparison has two values', () => {
    for (const comp of whichIsBiggerTemplate.defaultComparisons) {
      expect(typeof comp.valueA).toBe('string');
      expect(comp.valueA.length).toBeGreaterThan(0);
      expect(typeof comp.valueB).toBe('string');
      expect(comp.valueB.length).toBeGreaterThan(0);
    }
  });

  it('has default font size', () => {
    expect(typeof whichIsBiggerTemplate.defaultFontSize).toBe('number');
    expect(whichIsBiggerTemplate.defaultFontSize).toBeGreaterThan(0);
  });
});

// story: e01s03
import { renderWhichIsBigger } from '../render-which-is-bigger';
import { whichIsBiggerTemplate } from '../../templates/which-is-bigger';

describe('renderWhichIsBigger', () => {
  it('produces HTML containing the template title', () => {
    const html = renderWhichIsBigger(whichIsBiggerTemplate);
    expect(html).toContain(whichIsBiggerTemplate.name);
  });

  it('renders one comparison row per default comparison', () => {
    const html = renderWhichIsBigger(whichIsBiggerTemplate);
    const rowCount = (html.match(/<div class="comparison-row">/g) || []).length;
    expect(rowCount).toBe(whichIsBiggerTemplate.defaultComparisons.length);
  });

  it('includes each value in the HTML', () => {
    const html = renderWhichIsBigger(whichIsBiggerTemplate);
    for (const comp of whichIsBiggerTemplate.defaultComparisons) {
      expect(html).toContain(comp.valueA);
      expect(html).toContain(comp.valueB);
    }
  });

  it('returns a non-empty string', () => {
    const html = renderWhichIsBigger(whichIsBiggerTemplate);
    expect(typeof html).toBe('string');
    expect(html.length).toBeGreaterThan(0);
  });
});

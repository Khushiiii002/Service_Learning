// story: e01s04
// story: e02s04
import type { WorksheetTemplate } from '../templates/build-template';
import { renderAlphabetWorksheet } from './render-alphabet-worksheet';
import { renderMatchTheFollowing } from './render-match-the-following';
import { renderWhichIsBigger } from './render-which-is-bigger';

// Keep preview and export in sync when the editor doesn't supply a seed.
const DEFAULT_SEED = 42;

// Mulberry32 uses 32-bit operations so Bun, Jest and Hermes agree.
function seededRandom(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), seed | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 0x100000000;
  };
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateMultipleVersions(
  template: WorksheetTemplate,
  count: number,
  seed = DEFAULT_SEED,
): string[] {
  const random = seededRandom(seed);
  const order = <T>(items: T[]): T[] => count === 1 ? items : shuffled(items, random);
  return Array.from({ length: count }, () => {
    if ('defaultLetters' in template) {
      return renderAlphabetWorksheet({ ...template, defaultLetters: order(template.defaultLetters) });
    }
    if ('defaultPairs' in template) {
      const answers = order(template.defaultPairs);
      const defaultPairs = template.defaultPairs.map(({ left }, i) => ({ left, right: answers[i].right }));
      return renderMatchTheFollowing({ ...template, defaultPairs });
    }
    const defaultComparisons = order(template.defaultComparisons);
    return renderWhichIsBigger({ ...template, defaultComparisons });
  });
}

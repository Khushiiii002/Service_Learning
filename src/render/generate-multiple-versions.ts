// story: e01s04
import type { AlphabetWritingPracticeTemplate } from '../templates/alphabet-writing-practice';
import type { MatchTheFollowingTemplate } from '../templates/match-the-following';
import type { WhichIsBiggerTemplate } from '../templates/which-is-bigger';
import { renderAlphabetWorksheet } from './render-alphabet-worksheet';
import { renderMatchTheFollowing } from './render-match-the-following';
import { renderWhichIsBigger } from './render-which-is-bigger';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function rotateLetters(letters: string[], count: number): string[][] {
  const versions: string[][] = [];
  for (let v = 0; v < count; v++) {
    const shifted = letters.map((_, i) => ALPHABET[(i + v) % ALPHABET.length]);
    versions.push(shifted);
  }
  return versions;
}

function rotatePairs(pairs: { left: string; right: string }[], count: number): { left: string; right: string }[][] {
  const versions: { left: string; right: string }[][] = [];
  for (let v = 0; v < count; v++) {
    const shifted = pairs.map((p, i) => ({
      left: ALPHABET[(i + v) % ALPHABET.length],
      right: p.right,
    }));
    versions.push(shifted);
  }
  return versions;
}

function rotateComparisons(comps: { valueA: string; valueB: string }[], count: number): { valueA: string; valueB: string }[][] {
  const versions: { valueA: string; valueB: string }[][] = [];
  for (let v = 0; v < count; v++) {
    const shifted = comps.map((c, i) => ({
      valueA: ALPHABET[(i + v * 2) % ALPHABET.length],
      valueB: c.valueB,
    }));
    versions.push(shifted);
  }
  return versions;
}

export function generateMultipleVersions(
  template: AlphabetWritingPracticeTemplate | MatchTheFollowingTemplate | WhichIsBiggerTemplate,
  count: number,
): string[] {
  const versions: string[] = [];

  if ('defaultLetters' in template) {
    const t = template as AlphabetWritingPracticeTemplate;
    const letterSets = rotateLetters(t.defaultLetters.map((l) => l.character), count);
    for (const letters of letterSets) {
      const variant = {
        ...t,
        defaultLetters: letters.map((c) => ({ character: c, traceCount: 3 })),
      };
      versions.push(renderAlphabetWorksheet(variant));
    }
  } else if ('defaultPairs' in template) {
    const t = template as MatchTheFollowingTemplate;
    const pairSets = rotatePairs(t.defaultPairs, count);
    for (const pairs of pairSets) {
      const variant = { ...t, defaultPairs: pairs };
      versions.push(renderMatchTheFollowing(variant));
    }
  } else if ('defaultComparisons' in template) {
    const t = template as WhichIsBiggerTemplate;
    const compSets = rotateComparisons(t.defaultComparisons, count);
    for (const comps of compSets) {
      const variant = { ...t, defaultComparisons: comps };
      versions.push(renderWhichIsBigger(variant));
    }
  }

  return versions;
}

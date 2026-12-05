// story: e01s03
export interface SizeComparison {
  valueA: string;
  valueB: string;
}

export interface WhichIsBiggerTemplate {
  id: string;
  name: string;
  defaultComparisons: SizeComparison[];
  defaultFontSize: number;
}

export const whichIsBiggerTemplate: WhichIsBiggerTemplate = {
  id: 'which-is-bigger',
  name: 'Which Is Bigger',
  defaultComparisons: [
    { valueA: 'Elephant', valueB: 'Mouse' },
    { valueA: 'Mountain', valueB: 'Hill' },
    { valueA: 'Ocean', valueB: 'Pond' },
    { valueA: 'Whale', valueB: 'Goldfish' },
    { valueA: 'Tree', valueB: 'Flower' },
  ],
  defaultFontSize: 24,
};

// story: e01s02
export interface MatchPair {
  left: string;
  right: string;
}

export interface MatchTheFollowingTemplate {
  id: string;
  name: string;
  defaultPairs: MatchPair[];
  defaultFontSize: number;
}

export const matchTheFollowingTemplate: MatchTheFollowingTemplate = {
  id: 'match-the-following',
  name: 'Match the Following',
  defaultPairs: [
    { left: 'A', right: 'Ant' },
    { left: 'B', right: 'Ball' },
    { left: 'C', right: 'Cat' },
    { left: 'D', right: 'Dog' },
    { left: 'E', right: 'Egg' },
  ],
  defaultFontSize: 24,
};

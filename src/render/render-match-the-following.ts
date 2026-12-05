// story: e01s02
import type { MatchTheFollowingTemplate } from '../templates/match-the-following';

export function renderMatchTheFollowing(template: MatchTheFollowingTemplate): string {
  const rows = template.defaultPairs
    .map(
      (pair) => `
    <div class="pair-row">
      <span class="left">${pair.left}</span>
      <span class="right">${pair.right}</span>
    </div>
  `,
    )
    .join('');

  return `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${template.name}</title>
    <style>
      body { font-family: sans-serif; font-size: ${template.defaultFontSize}px; padding: 24px; }
      h1 { font-size: ${template.defaultFontSize * 1.5}px; margin-bottom: 24px; }
      .pair-row { display: flex; justify-content: space-between; margin-bottom: 16px; padding: 8px; border: 1px solid #ccc; }
      .left { font-weight: bold; }
      .right { text-align: right; }
    </style>
  </head>
  <body>
    <h1>${template.name}</h1>
    ${rows}
  </body>
</html>
`;
}

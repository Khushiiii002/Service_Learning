// story: e01s03
import type { WhichIsBiggerTemplate } from '../templates/which-is-bigger';

export function renderWhichIsBigger(template: WhichIsBiggerTemplate): string {
  const rows = template.defaultComparisons
    .map(
      (comp) => `
    <div class="comparison-row">
      <span class="value-a">${comp.valueA}</span>
      <span class="value-b">${comp.valueB}</span>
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
      .comparison-row { display: flex; justify-content: space-between; margin-bottom: 16px; padding: 8px; border: 1px solid #ccc; }
      .value-a { font-weight: bold; }
      .value-b { text-align: right; }
    </style>
  </head>
  <body>
    <h1>${template.name}</h1>
    ${rows}
  </body>
</html>
`;
}

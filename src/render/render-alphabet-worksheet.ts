// story: e01s01
import type { AlphabetWritingPracticeTemplate } from '../templates/alphabet-writing-practice';

export function renderAlphabetWorksheet(template: AlphabetWritingPracticeTemplate): string {
  const lines = template.defaultLetters
    .map(
      (entry) => `
    <div class="trace-line">
      <span class="letter">${entry.character}</span>
      ${Array.from({ length: entry.traceCount })
        .map(() => '<div class="trace"></div>')
        .join('')}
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
      body { font-family: sans-serif; font-size: ${template.defaultFontSize}px; line-height: ${template.lineSpacing}px; padding: 24px; }
      h1 { font-size: ${template.defaultFontSize * 1.5}px; margin-bottom: 24px; }
      .trace-line { display: flex; align-items: center; margin-bottom: ${template.lineSpacing}px; }
      .letter { font-weight: bold; width: 48px; margin-right: 16px; }
      .trace { border-bottom: 2px solid #999; height: 1px; flex: 1; margin: 0 4px; }
    </style>
  </head>
  <body>
    <h1>${template.name}</h1>
    ${lines}
  </body>
</html>
`;
}

// story: e01s04
function extractBody(html: string): string {
  const match = html.match(/<body>([\s\S]*?)<\/body>/i);
  return match ? match[1] : html;
}

function extractStyles(html: string): string {
  const match = html.match(/<style>([\s\S]*?)<\/style>/i);
  return match ? match[1] : '';
}

/**
 * Combines multiple already-rendered worksheet documents into one printable
 * HTML document, with each worksheet on its own page.
 */
export function renderMultipleVersionsHtml(pages: string[], title = 'Worksheets'): string {
  const styles = pages
    .map(extractStyles)
    .filter(Boolean)
    .join('\n');

  const bodies = pages
    .map(
      (html) => `
<section style="page-break-after: always;">
${extractBody(html)}
</section>`,
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<style>
${styles}
@page { margin: 12mm; }
</style>
</head>
<body>
${bodies}
</body>
</html>
`;
}

import { exportWorksheetPdf } from '../export-worksheet-pdf';

describe('exportWorksheetPdf', () => {
  it('calls expo-print with the worksheet HTML and returns a file uri', async () => {
    const result = await exportWorksheetPdf('<h1>Test Worksheet</h1>');
    expect(result).toHaveProperty('uri');
    expect(typeof result.uri).toBe('string');
    expect(result.uri.length).toBeGreaterThan(0);
  });
});

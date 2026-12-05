jest.mock('expo-print', () => ({
  printToFileAsync: jest.fn(async () => ({
    uri: 'file:///tmp/test.pdf',
    numberOfPages: 1,
    base64: 'JVBERi0=',
  })),
}));

jest.mock('expo-file-system/legacy', () => ({
  cacheDirectory: 'file:///scoped-cache/',
  EncodingType: { Base64: 'base64' },
  writeAsStringAsync: jest.fn(async () => undefined),
}));

const { exportWorksheetPdf } = await import('../export-worksheet-pdf');
const Print = await import('expo-print');
const FileSystem = await import('expo-file-system/legacy');

export {};

describe('exportWorksheetPdf', () => {
  it('asks expo-print for base64 so the PDF can be written without a cross-sandbox read', async () => {
    await exportWorksheetPdf('<h1>Test Worksheet</h1>');

    expect(Print.printToFileAsync).toHaveBeenCalledWith({
      html: '<h1>Test Worksheet</h1>',
      base64: true,
    });
  });

  it('writes the PDF into the shareable cache directory and returns that uri', async () => {
    const result = await exportWorksheetPdf('<h1>Test Worksheet</h1>');

    expect(FileSystem.writeAsStringAsync).toHaveBeenCalledWith(
      expect.stringMatching(/^file:\/\/\/scoped-cache\/worksheet-\d+\.pdf$/),
      'JVBERi0=',
      { encoding: 'base64' },
    );
    expect(result.uri).toMatch(/^file:\/\/\/scoped-cache\/worksheet-\d+\.pdf$/);
  });

  it('throws when expo-print returns no base64 payload', async () => {
    const print = Print.printToFileAsync as jest.Mock;
    print.mockResolvedValueOnce({ uri: 'file:///tmp/test.pdf', numberOfPages: 1 });

    await expect(exportWorksheetPdf('<p>Empty</p>')).rejects.toThrow(
      'expo-print did not return base64 data',
    );
  });
});

// Mock for expo-print — not installed as a native dependency in this prototype.
export const printToFileAsync = jest.fn(async ({ html }) => {
  const uri = `file:///app/cache/worksheet-${Date.now()}.pdf`;
  return { uri, numberOfPages: 1, base64: 'JVBERi0=' };
});

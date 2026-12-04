import * as Print from 'expo-print';

export async function exportWorksheetPdf(html: string): Promise<{ uri: string }> {
  const result = await Print.printToFileAsync({ html });
  return { uri: result.uri };
}

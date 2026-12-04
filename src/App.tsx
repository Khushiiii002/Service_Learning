import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { alphabetWritingPracticeTemplate } from './templates/alphabet-writing-practice';
import { renderAlphabetWorksheet } from './render/render-alphabet-worksheet';
import { exportWorksheetPdf } from './pdf/export-worksheet-pdf';

export default function App() {
  const [letters, setLetters] = useState(
    alphabetWritingPracticeTemplate.defaultLetters
      .map((e) => e.character)
    .join(''),
  );
  const [fontSize, setFontSize] = useState(
    alphabetWritingPracticeTemplate.defaultFontSize,
  );
  const [uri, setUri] = useState<string | null>(null);

  const handleGenerate = async () => {
    const template = {
      ...alphabetWritingPracticeTemplate,
      defaultLetters: letters.split('').map((c) => ({
        character: c,
        traceCount: 3,
      })),
      defaultFontSize: fontSize,
    };
    const html = renderAlphabetWorksheet(template);
    try {
      const { uri: pdfUri } = await exportWorksheetPdf(html);
      setUri(pdfUri);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate PDF');
    }
  };

  const handleShare = async () => {
    if (!uri) return;
    try {
      await Sharing.shareAsync(uri);
    } catch (error) {
      Alert.alert('Error', 'Failed to share PDF');
    }
  };

  return (
    <View style={styles.container} accessible={true} accessibilityLabel="Worksheet App">
      <Text style={styles.title} accessibilityLabel="App title">
        Worksheet App
      </Text>
      <Text style={styles.label} accessibilityLabel="Letters label">
        Letters
      </Text>
      <TextInput
        style={styles.input}
        value={letters}
        onChangeText={setLetters}
        accessibilityLabel="Letters input"
        accessibilityRole="text"
      />
      <Text style={styles.label} accessibilityLabel="Font size label">
        Font size
      </Text>
      <TextInput
        style={styles.input}
        value={String(fontSize)}
        onChangeText={(t) => setFontSize(parseInt(t, 10) || fontSize)}
        keyboardType="numeric"
        accessibilityLabel="Font size input"
        accessibilityRole="adjustable"
      />
      <Button
        title="Generate PDF"
        onPress={handleGenerate}
        accessibilityLabel="Generate PDF button"
      />
      {uri && (
        <Button
          title="Share PDF"
          onPress={handleShare}
          accessibilityLabel="Share PDF button"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    fontSize: 16,
    marginBottom: 8,
  },
});

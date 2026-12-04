import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
  Pressable,
} from 'react-native';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { alphabetWritingPracticeTemplate } from './templates/alphabet-writing-practice';
import { matchTheFollowingTemplate } from './templates/match-the-following';
import { whichIsBiggerTemplate } from './templates/which-is-bigger';
import { generateMultipleVersions } from './render/generate-multiple-versions';
import { renderMultipleVersionsHtml } from './render/render-multiple';
import { exportWorksheetPdf } from './pdf/export-worksheet-pdf';

type TemplateId = 'alphabet' | 'match' | 'bigger';

const TEMPLATE_OPTIONS: { id: TemplateId; label: string }[] = [
  { id: 'alphabet', label: 'Alphabet writing' },
  { id: 'match', label: 'Match the following' },
  { id: 'bigger', label: 'Which is bigger' },
];

const DEFAULT_LETTERS = alphabetWritingPracticeTemplate.defaultLetters
  .map((e) => e.character)
  .join('');

const DEFAULT_PAIRS = matchTheFollowingTemplate.defaultPairs
  .map((p) => `${p.left}=${p.right}`)
  .join('\n');

const DEFAULT_COMPARISONS = whichIsBiggerTemplate.defaultComparisons
  .map((c) => `${c.valueA}|${c.valueB}`)
  .join('\n');

function parsePairs(text: string) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [left, ...rest] = line.split('=');
      return { left: (left || '').trim(), right: rest.join('=').trim() };
    })
    .filter((p) => p.left && p.right);
}

function parseComparisons(text: string) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [valueA, valueB] = line.split('|').map((part) => part.trim());
      return { valueA, valueB };
    })
    .filter((c) => c.valueA && c.valueB);
}

export default function App() {
  const [templateId, setTemplateId] = useState<TemplateId>('alphabet');
  const [letters, setLetters] = useState(DEFAULT_LETTERS);
  const [pairs, setPairs] = useState(DEFAULT_PAIRS);
  const [comparisons, setComparisons] = useState(DEFAULT_COMPARISONS);
  const [fontSize, setFontSize] = useState(alphabetWritingPracticeTemplate.defaultFontSize);
  const [versions, setVersions] = useState(1);
  const [uri, setUri] = useState<string | null>(null);

  const buildTemplate = () => {
    if (templateId === 'alphabet') {
      const items = letters
        .split('')
        .map((c) => c.trim())
        .filter(Boolean)
        .map((c) => ({ character: c, traceCount: 3 }));
      return { ...alphabetWritingPracticeTemplate, defaultLetters: items, defaultFontSize: fontSize };
    }
    if (templateId === 'match') {
      return { ...matchTheFollowingTemplate, defaultPairs: parsePairs(pairs), defaultFontSize: fontSize };
    }
    return {
      ...whichIsBiggerTemplate,
      defaultComparisons: parseComparisons(comparisons),
      defaultFontSize: fontSize,
    };
  };

  const handleGenerate = async () => {
    const template = buildTemplate();
    if (
      ('defaultLetters' in template && template.defaultLetters.length === 0) ||
      ('defaultPairs' in template && template.defaultPairs.length === 0) ||
      ('defaultComparisons' in template && template.defaultComparisons.length === 0)
    ) {
      Alert.alert('Missing content', 'Add at least one item before generating.');
      return;
    }
    try {
      const safeVersions = Math.max(1, Math.min(20, Math.floor(versions) || 1));
      const pages = generateMultipleVersions(template, safeVersions);
      const html = renderMultipleVersionsHtml(pages, 'Worksheet');
      const result = await exportWorksheetPdf(html);
      setUri(result.uri);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      Alert.alert('Generate failed', message || 'Unknown error');
    }
  };

  const handleShare = async () => {
    if (!uri) return;
    try {
      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert('Unavailable', 'Sharing is not available on this device.');
        return;
      }
      const info = await FileSystem.getInfoAsync(uri);
      if (!info.exists) {
        setUri(null);
        Alert.alert('File missing', 'The generated PDF was not found. Please generate it again.');
        return;
      }
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
        dialogTitle: 'Share worksheet PDF',
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      Alert.alert('Share failed', message || 'Unknown error');
    }
  };

  return (
    <ScrollView style={styles.container} accessibilityLabel="Worksheet App">
      <Text style={styles.title} accessibilityLabel="App title">
        Worksheet App
      </Text>

      <Text style={styles.label}>Template</Text>
      <View style={styles.pickerRow}>
        {TEMPLATE_OPTIONS.map((opt) => (
          <Pressable
            key={opt.id}
            onPress={() => setTemplateId(opt.id)}
            accessibilityLabel={`Template: ${opt.id}`}
            accessibilityRole="button"
            style={[styles.pickerButton, templateId === opt.id && styles.pickerButtonActive]}
          >
            <Text style={templateId === opt.id ? styles.pickerTextActive : styles.pickerText}>
              {opt.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {templateId === 'alphabet' && (
        <>
          <Text style={styles.label} accessibilityLabel="Letters label">
            Letters
          </Text>
          <TextInput
            style={styles.input}
            value={letters}
            onChangeText={setLetters}
            accessibilityLabel="Letters input"
            accessibilityRole="text"
            autoCapitalize="characters"
          />
        </>
      )}

      {templateId === 'match' && (
        <>
          <Text style={styles.label} accessibilityLabel="Pairs label">
            Pairs (left=right, one per line)
          </Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={pairs}
            onChangeText={setPairs}
            accessibilityLabel="Pairs input"
            accessibilityRole="text"
            multiline
          />
        </>
      )}

      {templateId === 'bigger' && (
        <>
          <Text style={styles.label} accessibilityLabel="Comparisons label">
            Comparisons (itemA | itemB, one per line)
          </Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={comparisons}
            onChangeText={setComparisons}
            accessibilityLabel="Comparisons input"
            accessibilityRole="text"
            multiline
          />
        </>
      )}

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

      <Text style={styles.label} accessibilityLabel="Version count label">
        Number of versions
      </Text>
      <TextInput
        style={styles.input}
        value={String(versions)}
        onChangeText={(t) => setVersions(parseInt(t, 10) || 1)}
        keyboardType="numeric"
        accessibilityLabel="Version count input"
        accessibilityRole="adjustable"
      />

      <Button
        title="Generate PDF"
        onPress={handleGenerate}
        accessibilityLabel="Generate PDF button"
      />
      {uri && (
        <View style={styles.shareRow}>
          <Button
            title="Share PDF"
            onPress={handleShare}
            accessibilityLabel="Share PDF button"
          />
        </View>
      )}
    </ScrollView>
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
  pickerRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 4,
  },
  pickerButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  pickerButtonActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  pickerText: { color: '#222' },
  pickerTextActive: { color: '#fff', fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    fontSize: 16,
    marginBottom: 8,
    borderRadius: 6,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  shareRow: {
    marginTop: 12,
  },
});

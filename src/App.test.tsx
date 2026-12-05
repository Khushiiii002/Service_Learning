import React from 'react';
import { act, create, ReactTestInstance, ReactTestRenderer } from 'react-test-renderer';

(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

jest.mock('react-native', () => ({
  View: 'View',
  Text: 'Text',
  TextInput: 'TextInput',
  Button: 'Button',
  Pressable: 'Pressable',
  ScrollView: 'ScrollView',
  StyleSheet: { create: (obj: any) => obj },
  Platform: { OS: 'ios' },
  Alert: { alert: jest.fn() },
}));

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

jest.mock('expo-sharing', () => ({
  isAvailableAsync: jest.fn(async () => true),
  shareAsync: jest.fn(async () => ({})),
}));

const { default: App } = await import('./App');

function renderApp(): ReactTestRenderer {
  let renderer!: ReactTestRenderer;
  act(() => {
    renderer = create(<App />);
  });
  return renderer;
}

function findByLabel(root: ReactTestInstance, label: string) {
  return root.findAll(
    (node: ReactTestInstance) => node.props?.accessibilityLabel === label,
  );
}

function press(component: ReactTestInstance) {
  act(() => {
    component.props.onPress();
  });
}

async function pressAsync(component: ReactTestInstance) {
  await act(async () => {
    await component.props.onPress();
  });
}

describe('App', () => {
  it('renders without crashing', () => {
    const renderer = renderApp();
    expect(renderer).toBeTruthy();
  });

  it('renders accessible title and alphabet template by default', () => {
    const root = renderApp().root;
    expect(findByLabel(root, 'App title').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Letters input').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Font size input').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Version count input').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Generate PDF button').length).toBeGreaterThan(0);
  });

  it('switches to match-the-following template', () => {
    const renderer = renderApp();
    press(findByLabel(renderer.root, 'Template: match')[0]);
    expect(findByLabel(renderer.root, 'Pairs input').length).toBeGreaterThan(0);
    expect(findByLabel(renderer.root, 'Letters input').length).toBe(0);
  });

  it('switches to which-is-bigger template', () => {
    const renderer = renderApp();
    press(findByLabel(renderer.root, 'Template: bigger')[0]);
    expect(findByLabel(renderer.root, 'Comparisons input').length).toBeGreaterThan(0);
  });

  it('shares the generated PDF with an application/pdf share intent', async () => {
    const Sharing = await import('expo-sharing');
    const { Alert } = await import('react-native');
    const renderer = renderApp();

    await pressAsync(findByLabel(renderer.root, 'Generate PDF button')[0]);
    await pressAsync(findByLabel(renderer.root, 'Share PDF button')[0]);

    expect(Sharing.shareAsync).toHaveBeenCalledWith(
      expect.stringMatching(/^file:\/\/\/scoped-cache\/worksheet-\d+\.pdf$/),
      {
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
        dialogTitle: 'Share worksheet PDF',
      },
    );
    expect(Alert.alert).not.toHaveBeenCalled();
  });
});

import React from 'react';
import { create, ReactTestInstance } from 'react-test-renderer';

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
  printToFileAsync: jest.fn(async () => ({ uri: 'file:///tmp/test.pdf', numberOfPages: 1 })),
}));

jest.mock('expo-sharing', () => ({
  shareAsync: jest.fn(async () => ({})),
}));

const { default: App } = await import('./App');

function findByLabel(root: ReactTestInstance, label: string) {
  return root.findAll(
    (node: ReactTestInstance) => node.props?.accessibilityLabel === label,
  );
}

describe('App', () => {
  it('renders without crashing', () => {
    const renderer = create(<App />);
    expect(renderer).toBeTruthy();
  });

  it('renders accessible title and alphabet template by default', () => {
    const renderer = create(<App />);
    const root = renderer.root;
    expect(findByLabel(root, 'App title').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Letters input').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Font size input').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Version count input').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Generate PDF button').length).toBeGreaterThan(0);
  });

  it('switches to match-the-following template', () => {
    const renderer = create(<App />);
    const root = renderer.root;
    const matchPicker = findByLabel(root, 'Template: match')[0];
    expect(matchPicker).toBeTruthy();
    matchPicker.props.onPress();
    expect(findByLabel(root, 'Pairs input').length).toBeGreaterThan(0);
    expect(findByLabel(root, 'Letters input').length).toBe(0);
  });

  it('switches to which-is-bigger template', () => {
    const renderer = create(<App />);
    const root = renderer.root;
    const biggerPicker = findByLabel(root, 'Template: bigger')[0];
    biggerPicker.props.onPress();
    expect(findByLabel(root, 'Comparisons input').length).toBeGreaterThan(0);
  });
});

import React from 'react';
import { create, ReactTestInstance } from 'react-test-renderer';

jest.mock('react-native', () => ({
  View: 'View',
  Text: 'Text',
  TextInput: 'TextInput',
  Button: 'Button',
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

import App from './App';

describe('App', () => {
  it('renders without crashing', () => {
    const renderer = create(<App />);
    expect(renderer).toBeTruthy();
  });

  it('renders accessible title', () => {
    const renderer = create(<App />);
    const root = renderer.root;
    const title = root.findAll(
      (node: ReactTestInstance) => node.props?.accessibilityLabel === 'App title',
    );
    expect(title.length).toBeGreaterThan(0);
  });

  it('renders letters input with accessibility label', () => {
    const renderer = create(<App />);
    const root = renderer.root;
    const input = root.findAll(
      (node: ReactTestInstance) =>
        node.props?.accessibilityLabel === 'Letters input',
    );
    expect(input.length).toBeGreaterThan(0);
  });

  it('renders Generate PDF button', () => {
    const renderer = create(<App />);
    const root = renderer.root;
    const button = root.findAll(
      (node: ReactTestInstance) =>
        node.props?.accessibilityLabel === 'Generate PDF button',
    );
    expect(button.length).toBeGreaterThan(0);
  });
});

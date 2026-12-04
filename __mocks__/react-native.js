// Minimal mock of react-native for Jest testing.
// Components return string types so React Test Renderer treats them as host components.
export const View = 'View';
export const Text = 'Text';
export const TextInput = 'TextInput';
export const Button = 'Button';

export const StyleSheet = {
  create: (obj) => obj,
};

export const Platform = { OS: 'ios' };

export const Alert = {
  alert: jest.fn(),
};

const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Resolve React Native internal module used by expo-asset in Expo SDK 58.
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  'react-native/unstable-internals-do-not-use':
    require.resolve('./src/unstable-internals-stub.js'),
};

module.exports = config;

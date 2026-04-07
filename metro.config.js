// https://docs.expo.dev/guides/customizing-metro/
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// ─── Source Extensions ────────────────────────────────────────────────────────
// Add support for .cjs modules (some packages ship CommonJS)
if (!config.resolver.sourceExts.includes('cjs')) {
  config.resolver.sourceExts.push('cjs');
}

// ─── Asset Extensions ─────────────────────────────────────────────────────────
// Ensure SVG files are treated as assets (add svg support if needed later)
// config.transformer.babelTransformerPath = require.resolve('react-native-svg-transformer')

module.exports = config;

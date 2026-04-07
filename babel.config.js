module.exports = function (api) {
  api.cache(true);

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // ── Path Aliases ──────────────────────────────────────────────────────
      // Makes @/* imports work at runtime (Metro bundler level).
      // Mirrors tsconfig.json paths so TypeScript + Metro are in sync.
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.ts', '.android.ts', '.ts', '.tsx', '.js', '.jsx', '.json'],
          alias: {
            '@': './src',
            '@screens': './src/screens',
            '@components': './src/components',
            '@hooks': './src/hooks',
            '@store': './src/store',
            '@services': './src/services',
            '@theme': './src/theme',
            '@utils': './src/utils',
            '@constants': './src/constants',
            '@config': './src/config',
            '@layout': './src/layout',
            '@types': './src/utils/types',
            '@assets': './assets',
          },
        },
      ],
      // ── Reanimated ────────────────────────────────────────────────────────
      // MUST be last plugin
      'react-native-reanimated/plugin',
    ],
  };
};

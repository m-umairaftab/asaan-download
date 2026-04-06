/**
 * palette.js — CommonJS raw color values (single source of truth)
 *
 *   1. tailwind.config.js → require('./src/theme/palette.js')
 *   2. palette.ts         → import with TypeScript types
 *
 */

const green = {
  green1: 'hsl(136, 100%, 99.2%)',
  green2: 'hsl(140,  84%, 96.8%)',
  green3: 'hsl(143,  79%, 93.2%)',
  green4: 'hsl(145,  74%, 89.0%)',
  green5: 'hsl(147,  68%, 83.5%)',
  green6: 'hsl(148,  58%, 75.0%)',
  green7: 'hsl(149,  50%, 63.8%)',
  green8: 'hsl(150,  54%, 50.0%)',
  green9: 'hsl(151,  55%, 41.5%)', // PRIMARY solid
  green10: 'hsl(152,  57%, 37.0%)', // Hover
  green11: 'hsl(153,  60%, 30.5%)', // Text on light bg
  green12: 'hsl(155,  65%, 12.0%)', // High-contrast text
};

const greenDark = {
  green1: 'hsl(153,  30%,  7.5%)',
  green2: 'hsl(151,  40%,  9.5%)',
  green3: 'hsl(150,  48%, 12.0%)',
  green4: 'hsl(149,  53%, 14.5%)',
  green5: 'hsl(148,  57%, 17.0%)',
  green6: 'hsl(147,  60%, 20.5%)',
  green7: 'hsl(146,  65%, 25.0%)',
  green8: 'hsl(145,  70%, 32.0%)',
  green9: 'hsl(151,  55%, 41.5%)', // Same solid
  green10: 'hsl(152,  60%, 52.0%)',
  green11: 'hsl(153,  70%, 65.0%)',
  green12: 'hsl(140,  75%, 93.0%)',
};

const slate = {
  slate1: 'hsl(206, 30%, 98.8%)',
  slate2: 'hsl(210, 17%, 97.6%)',
  slate3: 'hsl(209, 13%, 95.3%)',
  slate4: 'hsl(209, 12%, 93.2%)',
  slate5: 'hsl(208, 12%, 91.1%)',
  slate6: 'hsl(208, 11%, 88.9%)',
  slate7: 'hsl(207, 11%, 85.9%)',
  slate8: 'hsl(205, 11%, 78.0%)',
  slate9: 'hsl(206,  6%, 56.1%)',
  slate10: 'hsl(206,  6%, 52.3%)',
  slate11: 'hsl(206,  6%, 43.5%)',
  slate12: 'hsl(206, 24%,  9.0%)',
};

const slateDark = {
  slate1: 'hsl(200,  7%,  8.8%)',
  slate2: 'hsl(195,  7%, 11.0%)',
  slate3: 'hsl(197,  7%, 13.6%)',
  slate4: 'hsl(198,  7%, 15.8%)',
  slate5: 'hsl(199,  6%, 17.9%)',
  slate6: 'hsl(201,  6%, 20.5%)',
  slate7: 'hsl(203,  6%, 24.3%)',
  slate8: 'hsl(207,  6%, 31.6%)',
  slate9: 'hsl(206,  6%, 43.9%)',
  slate10: 'hsl(206,  5%, 49.5%)',
  slate11: 'hsl(206,  6%, 63.0%)',
  slate12: 'hsl(210,  6%, 93.0%)',
};

const blackAlpha = {
  blackAlpha50: 'rgba(0,0,0,0.04)',
  blackAlpha100: 'rgba(0,0,0,0.06)',
  blackAlpha200: 'rgba(0,0,0,0.08)',
  blackAlpha300: 'rgba(0,0,0,0.16)',
  blackAlpha400: 'rgba(0,0,0,0.24)',
  blackAlpha500: 'rgba(0,0,0,0.36)',
  blackAlpha600: 'rgba(0,0,0,0.48)',
  blackAlpha700: 'rgba(0,0,0,0.64)',
  blackAlpha800: 'rgba(0,0,0,0.80)',
  blackAlpha900: 'rgba(0,0,0,0.92)',
};

module.exports = { green, greenDark, slate, slateDark, blackAlpha };

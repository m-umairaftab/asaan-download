/** @type {import('tailwindcss').Config} */

// Raw palette — single source of truth for Tailwind colors.
// Note: Keep these in sync with src/theme/theme.ts (light/dark semantic tokens).
const { green, greenDark, slate, slateDark } = require('./src/theme/palette.js');

module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],

  presets: [require('nativewind/preset')],

  // NativeWind: setColorScheme('dark') par saari dark: classes switch hoti hain
  darkMode: 'class',

  theme: {
    extend: {
      // ── Semantic color aliases ───────────────────────────────────────────────
      // className="bg-primary", "text-text-primary" etc ke liye.
      // Full green/slate scale zaroorat nahi hai Tailwind mein.
      colors: {
        primary: {
          DEFAULT: green.green9,
          hover: green.green10,
          text: green.green11,
          subtle: green.green3,
          border: green.green7,
        },
        background: {
          DEFAULT: slate.slate1,
          subtle: slate.slate2,
          'dark-DEFAULT': slateDark.slate1,
          'dark-subtle': slateDark.slate2,
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: slateDark.slate3,
        },
        text: {
          primary: slate.slate12,
          secondary: slate.slate11,
          muted: slate.slate9,
          inverse: '#FFFFFF',
          'dark-primary': slateDark.slate12,
          'dark-secondary': slateDark.slate11,
          'dark-muted': slateDark.slate9,
        },
        border: {
          DEFAULT: slate.slate6,
          strong: slate.slate8,
          dark: slateDark.slate6,
        },
        success: '#16A34A',
        error: '#DC2626',
        warning: '#D97706',
        info: '#2563EB',
      },

      // ── Font family ──────────────────────────────────────────────────────────
      fontFamily: {
        sans: ['Inter_400Regular', 'System'],
        'inter-medium': ['Inter_500Medium', 'System'],
        'inter-semibold': ['Inter_600SemiBold', 'System'],
        'inter-bold': ['Inter_700Bold', 'System'],
      },

      // ── Font size ────────────────────────────────────────────────────────────
      fontSize: {
        xs: ['10px', { lineHeight: '16px' }],
        sm: ['12px', { lineHeight: '18px' }],
        base: ['14px', { lineHeight: '20px' }],
        md: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '26px' }],
        xl: ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['28px', { lineHeight: '36px' }],
        '4xl': ['34px', { lineHeight: '40px' }],
        '5xl': ['40px', { lineHeight: '48px' }],
      },

      // ── Border radius ────────────────────────────────────────────────────────
      borderRadius: {
        none: '0px',
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
        '3xl': '24px',
        full: '9999px',
      },
    },
  },

  plugins: [],
};

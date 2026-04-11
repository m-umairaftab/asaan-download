/**
 * AnimatedSplash.tsx
 *
 * Premium animated splash screen with:
 *  1. Multi-layer radial glow background (deep, atmospheric)
 *  2. Revolving shimmer ring around the logo
 *  3. Animated floating particle orbs
 *  4. Logo spring entrance with subtle pulse
 *  5. Smooth animated progress bar
 *  6. Graceful fade-out transition
 */

import { useTheme } from '@/theme';
import LogoSvg from '@assets/images/logo.svg';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Dimensions, Easing, StyleSheet, View } from 'react-native';

const { width, height } = Dimensions.get('window');

// ─── Types ────────────────────────────────────────────────────────────────────
interface AnimatedSplashProps {
  onFinished: () => void;
}

// ─── Particle config ──────────────────────────────────────────────────────────
const PARTICLES = [
  { size: 6, top: 0.18, left: 0.12, delay: 0 },
  { size: 4, top: 0.28, left: 0.82, delay: 180 },
  { size: 8, top: 0.42, left: 0.06, delay: 90 },
  { size: 5, top: 0.6, left: 0.88, delay: 270 },
  { size: 7, top: 0.72, left: 0.15, delay: 150 },
  { size: 4, top: 0.15, left: 0.7, delay: 320 },
  { size: 5, top: 0.8, left: 0.72, delay: 60 },
  { size: 3, top: 0.5, left: 0.92, delay: 220 },
];

// ─── Component ────────────────────────────────────────────────────────────────
export function AnimatedSplash({ onFinished }: AnimatedSplashProps) {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();
  const startLoopsTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Animation values ────────────────────────────────────────────────────────
  const containerOpacity = useRef(new Animated.Value(1)).current;

  // Background glows
  const glow1Scale = useRef(new Animated.Value(0.3)).current;
  const glow1Opacity = useRef(new Animated.Value(0)).current;
  const glow2Scale = useRef(new Animated.Value(0.5)).current;
  const glow2Opacity = useRef(new Animated.Value(0)).current;
  const glow3Scale = useRef(new Animated.Value(0.2)).current;
  const glow3Opacity = useRef(new Animated.Value(0)).current;

  // Shimmer ring (revolves around logo)
  const ringRotate = useRef(new Animated.Value(0)).current;
  const ringOpacity = useRef(new Animated.Value(0)).current;
  const ringScale = useRef(new Animated.Value(0.6)).current;

  // Logo
  const logoScale = useRef(new Animated.Value(0.4)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  // Logo pulse (subtle breathe after entrance)
  const logoPulse = useRef(new Animated.Value(1)).current;

  // Card / text block
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(24)).current;

  // Progress bar
  const progressWidth = useRef(new Animated.Value(0)).current;
  const progressOpacity = useRef(new Animated.Value(0)).current;

  // Particles
  const particleAnims = useRef(
    PARTICLES.map(() => ({
      opacity: new Animated.Value(0),
      translateY: new Animated.Value(0),
    }))
  ).current;

  // ── Animation Sequence ──────────────────────────────────────────────────────
  useEffect(() => {
    SplashScreen.hideAsync();

    // Continuous ring rotation
    const ringLoop = Animated.loop(
      Animated.timing(ringRotate, {
        toValue: 1,
        duration: 3800,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    ringLoop.start();

    // Continuous logo pulse
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(logoPulse, {
          toValue: 1.04,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(logoPulse, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    // Particle float loops
    const particleLoops = PARTICLES.map((p, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(particleAnims[i].translateY, {
            toValue: -10,
            duration: 2000 + p.delay,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(particleAnims[i].translateY, {
            toValue: 0,
            duration: 2000 + p.delay,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      )
    );

    Animated.sequence([
      // ── Phase 1: Background glows bloom in ─────────────────────────────
      Animated.parallel([
        Animated.timing(glow1Scale, {
          toValue: 1,
          duration: 1000,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(glow1Opacity, {
          toValue: isDark ? 0.22 : 0.12,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(glow2Scale, {
          toValue: 1,
          duration: 900,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(glow2Opacity, {
          toValue: isDark ? 0.14 : 0.08,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(glow3Scale, {
          toValue: 1,
          duration: 1100,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: true,
        }),
        Animated.timing(glow3Opacity, {
          toValue: isDark ? 0.18 : 0.1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),

      // ── Phase 2: Ring + logo spring in simultaneously ───────────────────
      Animated.parallel([
        // Shimmer ring
        Animated.timing(ringOpacity, {
          toValue: 0.7,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(ringScale, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.back(1.4)),
          useNativeDriver: true,
        }),
        // Logo
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 60,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),

      // ── Phase 3: Particles fade in + card slides up ─────────────────────
      Animated.parallel([
        ...PARTICLES.map((p, i) =>
          Animated.timing(particleAnims[i].opacity, {
            toValue: isDark ? 0.55 : 0.35,
            duration: 400,
            delay: p.delay * 0.4,
            useNativeDriver: true,
          })
        ),
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 420,
          useNativeDriver: true,
        }),
        Animated.timing(cardTranslateY, {
          toValue: 0,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(progressOpacity, {
          toValue: 1,
          duration: 300,
          delay: 200,
          useNativeDriver: true,
        }),
        // Progress bar fills up
        Animated.timing(progressWidth, {
          toValue: 1, // will be converted via interpolation
          duration: 1200,
          delay: 250,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: false, // width can't use native driver
        }),
      ]),

      // ── Phase 4: Hold ───────────────────────────────────────────────────
      Animated.delay(420),

      // ── Phase 5: Fade out ────────────────────────────────────────────────
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 500,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      ringLoop.stop();
      pulseLoop.stop();
      particleLoops.forEach(l => l.stop());
      onFinished();
    });

    // Start looping animations after logo is visible
    startLoopsTimeout.current = setTimeout(() => {
      pulseLoop.start();
      particleLoops.forEach(l => l.start());
    }, 1400);

    return () => {
      if (startLoopsTimeout.current) {
        clearTimeout(startLoopsTimeout.current);
        startLoopsTimeout.current = null;
      }

      ringLoop.stop();
      pulseLoop.stop();
      particleLoops.forEach(l => l.stop());
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const ringRotateDeg = ringRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const progressBarWidth = progressWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        styles.container,
        { backgroundColor: colors.background, opacity: containerOpacity },
      ]}
      pointerEvents="none"
    >
      {/* ── Deep background glow 1 (large, centre) ─────────────────────── */}
      <Animated.View
        style={[
          styles.glow1,
          {
            backgroundColor: colors.primary,
            opacity: glow1Opacity,
            transform: [{ scale: glow1Scale }],
          },
        ]}
      />

      {/* ── Glow 2 (offset top-right, accent colour) ───────────────────── */}
      <Animated.View
        style={[
          styles.glow2,
          {
            backgroundColor: colors.primaryHover,
            opacity: glow2Opacity,
            transform: [{ scale: glow2Scale }],
          },
        ]}
      />

      {/* ── Glow 3 (offset bottom-left, deeper) ────────────────────────── */}
      <Animated.View
        style={[
          styles.glow3,
          {
            backgroundColor: colors.primaryBg,
            opacity: glow3Opacity,
            transform: [{ scale: glow3Scale }],
          },
        ]}
      />

      {/* ── Floating particles ─────────────────────────────────────────── */}
      {PARTICLES.map((p, i) => (
        <Animated.View
          key={i}
          style={[
            styles.particle,
            {
              width: p.size,
              height: p.size,
              borderRadius: p.size / 2,
              top: height * p.top,
              left: width * p.left,
              backgroundColor: colors.primary,
              opacity: particleAnims[i].opacity,
              transform: [{ translateY: particleAnims[i].translateY }],
            },
          ]}
        />
      ))}

      {/* ── Shimmer ring ───────────────────────────────────────────────── */}
      <Animated.View
        style={[
          styles.shimmerRing,
          {
            borderColor: colors.primary,
            opacity: ringOpacity,
            transform: [{ scale: ringScale }, { rotate: ringRotateDeg }],
          },
        ]}
      />
      {/* Second ring (counter so they form an "X" cross pattern) */}
      <Animated.View
        style={[
          styles.shimmerRingInner,
          {
            borderColor: colors.primaryBorder,
            opacity: ringOpacity,
            transform: [{ scale: ringScale }, { rotate: ringRotateDeg }],
          },
        ]}
      />

      {/* ── Logo ───────────────────────────────────────────────────────── */}
      <Animated.View
        style={[
          styles.logo,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }, { scale: logoPulse }],
          },
        ]}
      >
        <LogoSvg width={LOGO_SIZE} height={LOGO_SIZE} />
      </Animated.View>

      {/* ── Text card ──────────────────────────────────────────────────── */}
      <Animated.View
        style={[
          styles.card,
          {
            opacity: cardOpacity,
            transform: [{ translateY: cardTranslateY }],
          },
        ]}
      >
        {/* App name */}
        <Animated.Text style={[styles.appName, { color: colors.textPrimary }]}>
          {t('common.appName')}
        </Animated.Text>

        {/* Subtitle */}
        <Animated.Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {t('splash.subtitle')}
        </Animated.Text>

        {/* Accent line */}
        <View style={[styles.accentLine, { backgroundColor: colors.primary }]} />
      </Animated.View>

      {/* ── Animated progress bar ──────────────────────────────────────── */}
      <Animated.View
        style={[
          styles.progressTrack,
          {
            backgroundColor: colors.primaryBg,
            opacity: progressOpacity,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: progressBarWidth,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </Animated.View>

      {/* ── Version badge ──────────────────────────────────────────────── */}
      <Animated.Text
        style={[
          styles.version,
          {
            color: colors.textSecondary,
            opacity: cardOpacity,
          },
        ]}
      >
        v1.0
      </Animated.Text>
    </Animated.View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const LOGO_SIZE = 140;
const RING_SIZE = 200;
const RING_INNER = 172;
const GLOW1_SIZE = width * 1.3;
const GLOW2_SIZE = width * 0.8;
const GLOW3_SIZE = width * 0.9;
const PROGRESS_W = width * 0.52;

const styles = StyleSheet.create({
  container: {
    zIndex: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── Background glows ──
  glow1: {
    position: 'absolute',
    width: GLOW1_SIZE,
    height: GLOW1_SIZE,
    borderRadius: GLOW1_SIZE / 2,
  },
  glow2: {
    position: 'absolute',
    width: GLOW2_SIZE,
    height: GLOW2_SIZE,
    borderRadius: GLOW2_SIZE / 2,
    top: height * 0.05,
    right: -width * 0.25,
  },
  glow3: {
    position: 'absolute',
    width: GLOW3_SIZE,
    height: GLOW3_SIZE,
    borderRadius: GLOW3_SIZE / 2,
    bottom: height * 0.0,
    left: -width * 0.3,
  },

  // ── Particles ──
  particle: {
    position: 'absolute',
  },

  // ── Shimmer rings ──
  shimmerRing: {
    position: 'absolute',
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  shimmerRingInner: {
    position: 'absolute',
    width: RING_INNER,
    height: RING_INNER,
    borderRadius: RING_INNER / 2,
    borderWidth: 1,
    borderStyle: 'dotted',
  },

  // ── Logo ──
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
  },

  // ── Text card ──
  card: {
    marginTop: 32,
    alignItems: 'center',
  },
  appName: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    lineHeight: 18,
  },
  accentLine: {
    marginTop: 14,
    width: 36,
    height: 3,
    borderRadius: 3,
    opacity: 0.8,
  },

  // ── Progress bar ──
  progressTrack: {
    position: 'absolute',
    bottom: height * 0.1,
    width: PROGRESS_W,
    height: 3,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },

  // ── Version ──
  version: {
    position: 'absolute',
    bottom: height * 0.065,
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 1.2,
    opacity: 0.45,
  },
});

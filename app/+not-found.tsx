import { radius, spacing, type TColors, useTheme } from '@/theme';
import { Typography } from '@/theme/typography';
import { Link, Stack } from 'expo-router';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <>
      <Stack.Screen options={{ title: t('errors.notFoundNavTitle') }} />
      <View style={styles.container}>
        <Text style={styles.emoji}>🔍</Text>
        <Text style={styles.title}>{t('errors.notFoundTitle')}</Text>
        <Text style={styles.subtitle}>{t('errors.notFoundDescription')}</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>{t('errors.goHome')}</Text>
        </Link>
      </View>
    </>
  );
}

const createStyles = (colors: TColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      backgroundColor: colors.background,
    },
    emoji: {
      fontSize: 48,
      marginBottom: spacing.lg,
    },
    title: {
      ...Typography.h3,
      color: colors.textPrimary,
      marginBottom: spacing.sm,
      textAlign: 'center',
    },
    subtitle: {
      ...Typography.body2,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: spacing.xl,
    },
    link: {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radius.lg,
    },
    linkText: {
      ...Typography.body2,
      color: colors.textOnPrimary,
      fontWeight: '600',
    },
  });

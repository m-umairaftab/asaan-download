import { t } from '@/localization';
import { logger } from '@/utils/logger';
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ThemeContext } from 'styled-components/native';
import { styles } from './ErrorBoundary.styles';

// ─── Types ────────────────────────────────────────────────────────────────────

type TProps = {
  children: ReactNode;
  /** Optional custom fallback UI */
  fallback?: ReactNode;
};

type TState = {
  hasError: boolean;
  error: Error | null;
};

// ─── Component ────────────────────────────────────────────────────────────────

export class ErrorBoundary extends Component<TProps, TState> {
  static contextType = ThemeContext;

  state: TState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): TState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error('[ErrorBoundary]', error, info.componentStack);
    // TODO: Sentry.captureException(error, { extra: info })
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      const colors = (this.context as { colors?: Record<string, string> } | undefined)?.colors;

      return (
        <View style={[styles.container, { backgroundColor: colors?.background ?? '#fff' }]}>
          <Text style={styles.emoji}>⚠️</Text>
          <Text style={[styles.title, { color: colors?.textPrimary ?? '#111' }]}>
            {t('common.error')}
          </Text>
          <Text style={[styles.message, { color: colors?.textSecondary ?? '#666' }]}>
            {this.state.error?.message ?? t('errors.unexpected')}
          </Text>
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: colors?.primary ?? '#111',
                borderColor: colors?.primaryBorder ?? '#111',
              },
            ]}
            onPress={this.handleReset}
          >
            <Text style={[styles.buttonText, { color: colors?.textOnPrimary ?? '#fff' }]}>
              {t('common.retry')}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    return this.props.children;
  }
}

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { logger } from '@/utils/logger'
import { styles } from './ErrorBoundary.styles'

// ─── Types ────────────────────────────────────────────────────────────────────

type TProps = {
  children: ReactNode
  /** Optional custom fallback UI */
  fallback?: ReactNode
}

type TState = {
  hasError: boolean
  error: Error | null
}

// ─── Component ────────────────────────────────────────────────────────────────

export class ErrorBoundary extends Component<TProps, TState> {
  state: TState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): TState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error('[ErrorBoundary]', error, info.componentStack)
    // TODO: Sentry.captureException(error, { extra: info })
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback

      return (
        <View style={styles.container}>
          <Text style={styles.emoji}>⚠️</Text>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.message}>
            {this.state.error?.message ?? 'An unexpected error occurred.'}
          </Text>
          <TouchableOpacity style={styles.button} onPress={this.handleReset}>
            <Text style={styles.buttonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      )
    }

    return this.props.children
  }
}

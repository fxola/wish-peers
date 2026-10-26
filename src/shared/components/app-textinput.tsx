import React from 'react'
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native'

import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { colors, spacing } from '@/shared/theme/colors'
import { typography } from '../theme/typography'

interface Props extends TextInputProps {
  label?: string
  error?: string
  required?: boolean
  maxLength?: number
  showCounter?: boolean
}

export const AppTextInput = React.forwardRef<TextInput, Props>(
  (
    {
      label,
      error,
      required = false,
      showCounter = false,
      maxLength,
      value = '',
      multiline = false,
      style,
      ...props
    },
    ref
  ) => {
    const theme = useThemeColors()

    return (
      <View style={styles.field}>
        {!!label && (
          <AppText variant='label'>
            {label}{' '}
            {required && (
              <AppText color='primary' variant='subheading'>
                *
              </AppText>
            )}
          </AppText>
        )}

        <TextInput
          ref={ref}
          value={value}
          multiline={multiline}
          maxLength={maxLength}
          placeholderTextColor={colors.muted}
          textAlignVertical={multiline ? 'top' : 'center'}
          style={[
            styles.input,
            multiline && styles.textArea,
            {
              color: theme.text,
              backgroundColor: theme.background,
              borderColor: error ? colors.error : colors.border
            },
            style
          ]}
          {...props}
        />

        {showCounter && typeof maxLength === 'number' && (
          <AppText variant='caption' style={styles.counter}>
            {value.length}/{maxLength}
          </AppText>
        )}

        {!!error && (
          <AppText variant='caption' customColor={colors.error}>
            {error}
          </AppText>
        )}
      </View>
    )
  }
)

const styles = StyleSheet.create({
  field: {
    gap: spacing.s
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: spacing.m,
    paddingHorizontal: spacing.m,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.label.fontSize
  },
  textArea: {
    minHeight: 110,
    paddingTop: spacing.m
  },
  counter: {
    textAlign: 'right',
    opacity: 0.6
  }
})

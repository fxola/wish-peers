import React from 'react'
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle
} from 'react-native'

import type { ComponentProps } from 'react'

import { AppText } from './app-text'
import { AppIcon } from './app-icon'
import { colors } from '../theme/colors'
import { useThemeColors } from '../hooks/useThemeColors'
import Lucide from '@react-native-vector-icons/lucide'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'
type IconName = ComponentProps<typeof Lucide>['name']

interface Props extends Omit<PressableProps, 'children' | 'style'> {
  title: string
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: IconName
  iconPosition?: 'left' | 'right'
  loading?: boolean
  fullWidth?: boolean
  style?: StyleProp<ViewStyle>
}

export function AppButton({
  title,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
  onPress,
  ...props
}: Props) {
  const theme = useThemeColors()

  const isDisabled = disabled || loading

  const buttonColors = {
    primary: {
      background: colors.primary,
      text: theme.background,
      border: colors.primary
    },
    secondary: {
      background: colors.softLilac,
      text: colors.primary,
      border: colors.softLilac
    },
    outline: {
      background: 'transparent',
      text: colors.primary,
      border: colors.primary
    },
    ghost: {
      background: 'transparent',
      text: colors.primary,
      border: 'transparent'
    }
  }

  const current = buttonColors[variant]

  const sizeStyles = {
    sm: {
      paddingVertical: 10,
      paddingHorizontal: 14,
      iconSize: 18,
      fontSize: 14
    },
    md: {
      paddingVertical: 14,
      paddingHorizontal: 18,
      iconSize: 20,
      fontSize: 16
    },
    lg: {
      paddingVertical: 18,
      paddingHorizontal: 24,
      iconSize: 24,
      fontSize: 18
    }
  }

  const currentSize = sizeStyles[size]

  const renderIcon = () => {
    if (!icon) return null

    return <AppIcon name={icon} size={currentSize.iconSize} customColor={current.text} />
  }

  return (
    <Pressable
      {...props}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole='button'
      accessibilityState={{
        disabled: isDisabled,
        busy: loading
      }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: current.background,
          borderColor: current.border,
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
          alignSelf: fullWidth ? 'stretch' : 'center',
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }]
        },
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator size='small' color={current.text} />
      ) : (
        <View style={styles.content}>
          {iconPosition === 'left' && renderIcon()}

          <AppText
            variant='subheading'
            customColor={current.text}
            style={[styles.text, { fontSize: currentSize.fontSize }]}
          >
            {title}
          </AppText>

          {iconPosition === 'right' && renderIcon()}
        </View>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: 200,
    alignItems: 'center',
    justifyContent: 'center'
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10
  },
  text: {
    textAlign: 'center',
    flexShrink: 1
  }
})

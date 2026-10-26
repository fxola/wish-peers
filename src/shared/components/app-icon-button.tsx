import React from 'react'
import { Pressable, StyleSheet } from 'react-native'

import { AppIcon, type IconName } from './app-icon'
import { useThemeColors } from '../hooks/useThemeColors'

interface Props {
  icon: IconName
  accessibilityLabel: string
  onPress: () => void
  size?: number
}

export function AppIconButton({ icon, accessibilityLabel, onPress, size = 20 }: Props) {
  const theme = useThemeColors()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole='button'
      accessibilityLabel={accessibilityLabel}
      hitSlop={4}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.secondary },
        pressed && styles.pressed
      ]}
    >
      <AppIcon name={icon} size={size} color='primary' />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  pressed: {
    opacity: 0.7
  }
})

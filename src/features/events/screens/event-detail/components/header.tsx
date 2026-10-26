import React from 'react'
import { Pressable, StyleSheet, View } from 'react-native'

import { AppIcon } from '@/shared/components/app-icon'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { spacing } from '@/shared/theme/colors'

interface Props {
  onBackPress: () => void
  onInvitePress: () => void
}

export function EventDetailHeader({ onBackPress, onInvitePress }: Props) {
  const theme = useThemeColors()

  return (
    <View style={styles.header}>
      <Pressable
        onPress={onBackPress}
        accessibilityRole='button'
        accessibilityLabel='Go back'
        hitSlop={4}
        style={({ pressed }) => [
          styles.headerButton,
          { backgroundColor: theme.secondary },
          pressed && styles.pressed
        ]}
      >
        <AppIcon name='chevron-left' size={24} />
      </Pressable>
      <AppText variant='heading' style={styles.headerTitle}>
        Event Details
      </AppText>
      <Pressable
        onPress={onInvitePress}
        accessibilityRole='button'
        accessibilityLabel='Invite friends'
        hitSlop={4}
        style={({ pressed }) => [
          styles.headerButton,
          { backgroundColor: theme.secondary },
          pressed && styles.pressed
        ]}
      >
        <AppIcon name='user-plus-2' size={20} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    minHeight: 56,
    paddingHorizontal: spacing.m,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.s
  },
  headerTitle: {
    flexShrink: 1,
    textAlign: 'center'
  },
  headerButton: {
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

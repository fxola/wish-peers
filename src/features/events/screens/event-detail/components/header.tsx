import React from 'react'
import { StyleSheet, View } from 'react-native'

import { AppIconButton } from '@/shared/components/app-icon-button'
import { AppText } from '@/shared/components/app-text'
import { spacing } from '@/shared/theme/colors'

interface Props {
  onBackPress: () => void
  onInvitePress?: () => void
}

export function EventDetailHeader({ onBackPress, onInvitePress }: Props) {
  return (
    <View style={styles.header}>
      <AppIconButton
        icon='chevron-left'
        accessibilityLabel='Go back'
        size={24}
        onPress={onBackPress}
      />
      <AppText variant='heading' style={styles.headerTitle}>
        Event Details
      </AppText>
      {onInvitePress ? (
        <AppIconButton
          icon='user-plus-2'
          accessibilityLabel='Invite friends'
          onPress={onInvitePress}
        />
      ) : (
        <View style={styles.headerSpacer} />
      )}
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
  headerSpacer: {
    width: 40
  }
})

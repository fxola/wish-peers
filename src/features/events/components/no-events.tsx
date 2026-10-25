import React from 'react'
import { View, StyleSheet } from 'react-native'
import { colors } from '@/shared/theme/colors'
import { AppText } from '@/shared/components/app-text'
import { AppIcon } from '@/shared/components/app-icon'
import { AppButton } from '@/shared/components/app-button'

interface Props {
  onCreateEvent: () => void
  onJoinEvent: () => void
}

export function EmptyEvents({ onCreateEvent, onJoinEvent }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.illustration}>
        <View style={styles.iconContainer}>
          <AppIcon name='gift' size={48} customColor={colors.primary} />
        </View>
      </View>

      <View style={styles.content}>
        <AppText variant='heading'>No events yet!</AppText>

        <AppText variant='body' style={styles.description}>
          Your wishlist is waiting to happen!
        </AppText>
        <AppText variant='body' style={styles.description}>
          Start an event and let your friends know what you'd love, or join theirs and spread some
          joy.
        </AppText>
      </View>

      <View style={styles.buttonContainer}>
        <AppButton
          onPress={onCreateEvent}
          accessibilityRole='button'
          title='Create'
          size='lg'
          accessibilityLabel='Create your first event'
        />
        <AppButton
          onPress={onJoinEvent}
          accessibilityRole='button'
          title='Join'
          size='lg'
          variant='secondary'
          accessibilityLabel='Join your first event'
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
    gap: 28
  },
  illustration: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primarySubtle,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  iconContainer: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.softLilac,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  content: {
    alignItems: 'center',
    gap: 12,
    maxWidth: 320
  },

  description: {
    textAlign: 'center',
    opacity: 0.7
  },
  buttonContainer: { width: '100%', gap: 12 }
})

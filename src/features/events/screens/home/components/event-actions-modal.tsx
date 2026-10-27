import React from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { AppButton } from '@/shared/components/app-button'
import { AppIconButton } from '@/shared/components/app-icon-button'
import { AppModal } from '@/shared/components/app-modal'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { spacing } from '@/shared/theme/colors'

interface Props {
  visible: boolean
  onClose: () => void
  onCreateEvent: () => void
}

export function EventActionsModal({ visible, onClose, onCreateEvent }: Props) {
  const theme = useThemeColors()
  const { bottom } = useSafeAreaInsets()

  return (
    <AppModal
      visible={visible}
      toggleModal={onClose}
      position='flex-end'
      containerStyle={{ ...styles.sheet, backgroundColor: theme.background }}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <AppText variant='heading' accessibilityRole='header' style={styles.title}>
            What are we celebrating?
          </AppText>
          <AppIconButton icon='x' accessibilityLabel='Close event options' onPress={onClose} />
        </View>

        <AppText variant='body' color='textSecondary'>
          Start a wishlist for your celebration, or join a friend's and help make their wishes come
          true.
        </AppText>

        <View style={styles.actions}>
          <AppButton title='Create an event' icon='plus' size='lg' onPress={onCreateEvent} />
          <AppButton title='Join an event' icon='users' size='lg' variant='secondary' />
        </View>
      </View>
    </AppModal>
  )
}

const styles = StyleSheet.create({
  sheet: {
    width: '100%',
    maxWidth: 520,
    maxHeight: '90%',
    alignSelf: 'center',
    borderTopLeftRadius: spacing.l,
    borderTopRightRadius: spacing.l,
    overflow: 'hidden'
  },
  scroll: {
    flexGrow: 0
  },
  content: {
    padding: spacing.l,
    paddingBottom: spacing.xxl,
    gap: spacing.l
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s
  },
  title: {
    flex: 1
  },
  actions: {
    gap: spacing.m
  },
  centered: {
    textAlign: 'center'
  }
})

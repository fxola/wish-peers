import React from 'react'
import { StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { AppButton } from '@/shared/components/app-button'
import { AppIcon } from '@/shared/components/app-icon'
import { AppIconButton } from '@/shared/components/app-icon-button'
import { AppModal } from '@/shared/components/app-modal'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { colors, spacing } from '@/shared/theme/colors'

interface Props {
  visible: boolean
  inviteCode?: string
  isGenerating?: boolean
  isCopied?: boolean
  copyButtonText: string
  onClose: () => void
  onGenerate: () => void
  onCopy: () => void
}

export function InviteFriendModal({
  visible,
  inviteCode,
  isGenerating,
  isCopied,
  copyButtonText,
  onClose,
  onGenerate,
  onCopy
}: Props) {
  const theme = useThemeColors()
  const { bottom } = useSafeAreaInsets()

  return (
    <AppModal
      visible={visible}
      toggleModal={onClose}
      position='flex-end'
      containerStyle={{ ...styles.sheet, backgroundColor: theme.background }}
    >
      <View style={[styles.content, { paddingBottom: Math.max(bottom, spacing.l) }]}>
        <View style={styles.header}>
          <View style={styles.heading}>
            <AppText variant='heading' accessibilityRole='header'>
              Invite Your Friends
            </AppText>
          </View>
          <AppIconButton icon='x' accessibilityLabel='Close invitation' onPress={onClose} />
        </View>

        {inviteCode ? (
          <View style={styles.codeBox}>
            <AppText variant='subheading' selectable color='primary'>
              {inviteCode}
            </AppText>
          </View>
        ) : (
          <AppText variant='body' color='textSecondary'>
            Generate a code, then share it with someone. Once they join your event, they will be
            able to pick gifts from your wishlist
          </AppText>
        )}

        {inviteCode ? (
          <AppButton
            title={copyButtonText}
            icon={isCopied ? 'check' : 'copy'}
            size='lg'
            onPress={onCopy}
          />
        ) : (
          <AppButton
            title='Generate invite code'
            icon='sparkles'
            size='lg'
            loading={isGenerating}
            onPress={onGenerate}
          />
        )}

        <View style={styles.privacy}>
          <AppIcon name='lock' size={14} color='textMuted' />
          <AppText variant='caption' color='textMuted' style={styles.privacyText}>
            Share this code privately.
          </AppText>
        </View>
      </View>
    </AppModal>
  )
}

const styles = StyleSheet.create({
  sheet: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    borderTopLeftRadius: spacing.l,
    borderTopRightRadius: spacing.l,
    overflow: 'hidden'
  },
  content: {
    padding: spacing.l,
    gap: spacing.l
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.m
  },
  heading: {
    flex: 1
  },
  codeBox: {
    borderRadius: spacing.m,
    backgroundColor: colors.softLilac,
    padding: spacing.l
  },

  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.s
  },
  privacyText: {
    flexShrink: 1
  }
})

import React from 'react'
import { StyleSheet, View } from 'react-native'

import { AppButton } from '@/shared/components/app-button'
import { AppIcon, IconName } from '@/shared/components/app-icon'
import { AppText } from '@/shared/components/app-text'
import { colors, spacing } from '@/shared/theme/colors'
import type { WishlistGift } from '../../events/screens/event-detail/hooks/use-event-detail-controller'

interface StatusPresentation {
  icon: IconName
  label: string
  color: 'primary' | 'textSecondary' | 'error'
  message?: string
  action: 'claim' | 'release' | null
}

const statusConfig: Record<WishlistGift['status'], StatusPresentation> = {
  available: {
    icon: 'circle',
    label: 'Available to claim',
    color: 'textSecondary',
    action: 'claim'
  },
  pending_sync: {
    icon: 'clock-3',
    label: 'Pending sync',
    color: 'primary',
    message:
      'Your claim is saved on this device. It will sync with your friends when you reconnect.',
    action: 'release'
  },
  mine: {
    icon: 'circle-check',
    label: 'Claimed by you',
    color: 'primary',
    action: 'release'
  },
  other: {
    icon: 'lock-keyhole',
    label: 'Claimed by a friend',
    color: 'textSecondary',
    action: null
  },
  conflicted: {
    icon: 'triangle-alert',
    label: 'Overlapping picks',
    color: 'error',
    message:
      'You and a friend picked this gift while offline. Coordinate who will buy it, or release your pick to let them take it.',
    action: 'release'
  }
}

interface Props {
  gift: WishlistGift
  onClaim: (id: string) => void
  onRelease: (id: string) => void
}

export function WishlistItemStatus({ gift, onClaim, onRelease }: Props) {
  const config = statusConfig[gift.status] || statusConfig['available']
  const actionLabel = config.action === 'claim' ? 'Claim' : 'Release'
  const onAction = config.action === 'claim' ? onClaim : onRelease

  return (
    <View style={styles.section}>
      {config.message ? (
        <AppText variant='caption' color='textSecondary'>
          {config.message}
        </AppText>
      ) : null}

      <View style={styles.row}>
        <View style={styles.status} accessibilityLiveRegion='polite'>
          <AppIcon name={config.icon} size={16} color={config.color} />
          <AppText variant='caption' color={config.color} style={styles.statusText}>
            {config.label}
          </AppText>
        </View>

        {config.action ? (
          <AppButton
            title={actionLabel}
            size='sm'
            variant={config.action === 'claim' ? 'primary' : 'outline'}
            fullWidth={false}
            accessibilityLabel={`${actionLabel} ${gift.name}`}
            onPress={() => onAction(gift.id)}
          />
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  section: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.m,
    gap: spacing.s
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.s
  },
  status: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  statusText: {
    flex: 1
  }
})

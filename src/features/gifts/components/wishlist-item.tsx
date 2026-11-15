import React from 'react'
import { StyleSheet, View } from 'react-native'

import { AppButton } from '@/shared/components/app-button'
import { AppIcon } from '@/shared/components/app-icon'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { colors, spacing } from '@/shared/theme/colors'
import { WishlistItemStatus } from './wishlist-item-status'
import { Gift } from '../schema'

interface Props {
  gift: Gift
  isOwner: boolean
  onEdit: (id: string) => void
  onClaim: (giftId: string, eventId: string) => void
  onRelease: (id: string) => void
}

export function WishlistItem({ gift, isOwner, onEdit, onClaim, onRelease }: Props) {
  const theme = useThemeColors()

  const handleClaim = () => {
    onClaim(gift.id, gift.eventId)
  }

  return (
    <View style={styles.card}>
      <View style={styles.giftRow}>
        <View style={[styles.iconTile, { backgroundColor: theme.secondary }]}>
          <AppIcon name='gift' size={20} color='primary' />
        </View>
        <View style={styles.giftHeading}>
          <AppText variant='body'>{gift.name}</AppText>
        </View>
      </View>

      {gift.description ? (
        <AppText variant='label' color='textSecondary'>
          {gift.description}
        </AppText>
      ) : null}

      {isOwner ? (
        <AppButton
          title='Edit gift'
          icon='pencil'
          size='sm'
          variant='ghost'
          fullWidth={false}
          style={styles.editButton}
          accessibilityLabel={`Edit ${gift.name}`}
          onPress={() => onEdit(gift.id)}
        />
      ) : (
        <WishlistItemStatus gift={gift} onClaim={handleClaim} onRelease={onRelease} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    padding: spacing.m,
    gap: spacing.m
  },
  giftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.m
  },
  iconTile: {
    width: 45,
    height: 45,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  giftHeading: {
    flex: 1
  },
  editButton: {
    alignSelf: 'flex-end',
    marginTop: -spacing.s,
    marginBottom: -spacing.s,
    marginRight: -spacing.s
  }
})

import React from 'react'
import { StyleSheet, View } from 'react-native'

import { AppButton } from '@/shared/components/app-button'
import { AppIcon } from '@/shared/components/app-icon'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { spacing } from '@/shared/theme/colors'
import { Event } from '../../../schema'

interface Props {
  isOwner: boolean
  event: Event
  giftCount: number
  onAddGift: () => void
}

export function WishlistHeader({ isOwner, event, giftCount, onAddGift }: Props) {
  const theme = useThemeColors()

  return (
    <View style={styles.container}>
      <View style={[styles.banner, { backgroundColor: `${theme.primary}10` }]}>
        <View style={styles.bannerTop}>
          <View style={[styles.bannerIcon, { backgroundColor: theme.secondary }]}>
            <AppIcon name='party-popper' size={30} color='primary' />
          </View>
          <View style={[styles.roleBadge, { backgroundColor: theme.background }]}>
            <AppIcon name={isOwner ? 'crown' : 'heart'} size={14} color='primary' />
            <AppText variant='caption' color='primary'>
              {isOwner ? 'Your celebration' : "You're invited"}
            </AppText>
          </View>
        </View>
        <AppText variant='heading' accessibilityRole='header'>
          {event.name}
        </AppText>
        <View style={styles.dateRow}>
          <AppIcon name='calendar-days' size={17} color='primary' />
          <AppText variant='body' color='textSecondary' style={styles.flex}>
            {event.date}
          </AppText>
        </View>
        <AppText variant='label' color='textSecondary'>
          {event.description}
        </AppText>
      </View>

      <View style={styles.wishlistHeading}>
        <View style={styles.sectionTitle}>
          <AppText variant='heading' accessibilityRole='header'>
            The Wishlist
          </AppText>
          <AppText variant='caption' color='textSecondary'>
            {giftCount} {giftCount === 1 ? 'wish' : 'wishes'}
          </AppText>
        </View>
        {isOwner ? (
          <AppButton
            title='Add gift'
            icon='plus'
            size='sm'
            variant='secondary'
            fullWidth={false}
            onPress={onAddGift}
          />
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.m,
    paddingBottom: spacing.l
  },
  flex: {
    flex: 1
  },
  banner: {
    borderRadius: 24,
    padding: spacing.l,
    gap: spacing.m
  },
  bannerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.s,
    flexWrap: 'wrap'
  },
  bannerIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 200,
    paddingHorizontal: 10,
    paddingVertical: spacing.s,
    gap: 6
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s
  },
  wishlistHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.s,
    marginTop: spacing.l,
    flexWrap: 'wrap'
  },
  sectionTitle: {
    gap: spacing.s
  }
})

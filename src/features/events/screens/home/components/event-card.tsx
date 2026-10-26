import React from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { AppIcon } from '@/shared/components/app-icon'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { colors, spacing } from '@/shared/theme/colors'
import type { Event } from '../../../schema'
import type { HomeEvent } from '../hooks/use-home-controller'

interface Props {
  event: HomeEvent
  onPress: (event: Event) => void
}

export function EventCard({ event, onPress }: Props) {
  const theme = useThemeColors()

  return (
    <Pressable
      onPress={() => onPress(event)}
      accessibilityRole='button'
      accessibilityLabel={`Open ${event.name}`}
      accessibilityHint='Opens event details'
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.topRow}>
        <View style={[styles.iconTile, { backgroundColor: theme.secondary }]}>
          <AppIcon name='party-popper' size={24} color='primary' />
        </View>
        <AppText variant='subheading' numberOfLines={1} style={styles.title}>
          {event.name}
        </AppText>
        <AppIcon name='chevron-right' size={20} color='textMuted' />
      </View>

      {event.description ? (
        <AppText variant='label' color='textSecondary' numberOfLines={2}>
          {event.description}
        </AppText>
      ) : null}

      <View style={styles.metaRow}>
        <View style={styles.dateRow}>
          <AppIcon name='calendar-days' size={15} color='primary' />
          <AppText variant='caption' color='textSecondary' numberOfLines={1}>
            {event.dateLabel}
          </AppText>
        </View>

        <View style={[styles.roleBadge, { backgroundColor: theme.secondary }]}>
          <AppIcon name={event.isOwner ? 'crown' : 'heart'} size={12} color='secondaryText' />
          <AppText variant='caption' color='secondaryText'>
            {event.roleLabel}
          </AppText>
        </View>
      </View>
    </Pressable>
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
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }]
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.m
  },
  iconTile: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    flex: 1
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.s,
    flexWrap: 'wrap'
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 200,
    paddingHorizontal: spacing.s,
    paddingVertical: 4,
    gap: 4
  }
})

import React from 'react'
import { StyleSheet, View } from 'react-native'
import { AppIcon } from '@/shared/components/app-icon'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { spacing } from '@/shared/theme/colors'

interface Props {
  emptyText: string
}

export function WishlistEmpty({ emptyText }: Props) {
  const theme = useThemeColors()

  return (
    <View style={styles.empty}>
      <View style={[styles.emptyIcon, { backgroundColor: theme.secondary }]}>
        <AppIcon name='gift' size={25} color='primary' />
      </View>
      <AppText variant='subheading' style={styles.centered}>
        No Gifts!
      </AppText>
      <AppText variant='label' color='textSecondary' style={styles.centered}>
        {emptyText}
      </AppText>
    </View>
  )
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.l,
    marginTop: spacing.l,
    gap: spacing.m
  },
  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center'
  },
  centered: {
    textAlign: 'center'
  }
})

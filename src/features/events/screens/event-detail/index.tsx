import React from 'react'
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native'

import { AddGiftModal } from '@/features/gifts/components/add-gift-modal'
import { AppScreen } from '@/shared/components/app-screen'
import { Router } from '@/shared/navigation/router'
import { spacing } from '@/shared/theme/colors'
import { EventDetailHeader } from './components/header'
import { InviteFriendModal } from './components/invite-friend-modal'
import { WishlistEmpty } from './components/wishlist-empty'
import { WishlistHeader } from './components/wishlist-header'
import { WishlistItem } from '@/features/gifts/components/wishlist-item'
import { useEventDetailController } from './hooks/use-event-detail-controller'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { AppText } from '@/shared/components/app-text'
import { AppButton } from '@/shared/components/app-button'

export default function EventDetail() {
  const { vm, actions } = useEventDetailController()
  const theme = useThemeColors()

  return (
    <AppScreen edges={['top']}>
      <EventDetailHeader
        onBackPress={Router.goBack}
        onInvitePress={vm.isOwner ? actions.openInvite : undefined}
      />
      {vm.status === 'loading' ? (
        <View style={styles.state}>
          <ActivityIndicator color={theme.primary} size='large' />
        </View>
      ) : vm.status === 'error' ? (
        <View style={styles.state}>
          <AppText variant='subheading'>Couldn't load Wishlist</AppText>
          <AppText variant='label' color='textSecondary' style={styles.centered}>
            {vm.error}
          </AppText>
          <AppButton
            title='Try again'
            size='sm'
            variant='secondary'
            fullWidth={false}
            onPress={actions.retry}
          />
        </View>
      ) : (
        <FlatList
          data={vm.gifts}
          keyExtractor={(gift) => gift.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <WishlistItem
              //@ts-ignore
              gift={item}
              isOwner={vm.isOwner}
              onEdit={() => {}}
              onClaim={actions.claimGift}
              onRelease={actions.releaseGift}
            />
          )}
          ListHeaderComponent={
            <WishlistHeader
              isOwner={vm.isOwner}
              event={vm.event}
              giftCount={vm.giftCount}
              onAddGift={actions.addGift}
            />
          }
          ListEmptyComponent={<WishlistEmpty emptyText={vm.emptyText} />}
        />
      )}
      <AddGiftModal
        visible={vm.addGift.visible}
        control={vm.addGift.control}
        isSubmitting={vm.addGift.isSubmitting}
        onClose={actions.closeaddGift}
        onSave={actions.saveGift}
      />
      <InviteFriendModal
        {...vm.invite}
        onClose={actions.closeInvite}
        onGenerate={actions.generateInvite}
        onCopy={actions.copyInvite}
      />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.l,
    paddingTop: spacing.m,
    marginTop: spacing.l,
    paddingBottom: spacing.xl * 2
  },
  separator: {
    height: spacing.m
  },
  state: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.m,
    paddingHorizontal: spacing.l
  },
  centered: {
    textAlign: 'center'
  }
})

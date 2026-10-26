import React from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import { AppScreen } from '@/shared/components/app-screen'
import { Router } from '@/shared/navigation/router'
import { spacing } from '@/shared/theme/colors'
import { EventDetailHeader } from './components/header'
import { WishlistEmpty } from './components/wishlist-empty'
import { WishlistHeader } from './components/wishlist-header'
import { WishlistItem } from './components/wishlist-item'
import { useEventDetailController } from './hooks/use-event-detail-controller'

export default function EventDetail() {
  const { vm, actions } = useEventDetailController()

  return (
    <AppScreen edges={['top']}>
      <EventDetailHeader onBackPress={Router.goBack} onInvitePress={() => {}} />
      <FlatList
        data={vm.gifts}
        keyExtractor={(gift) => gift.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <WishlistItem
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
            onAddGift={() => {}}
          />
        }
        ListEmptyComponent={<WishlistEmpty emptyText={vm.emptyText} />}
      />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.l,
    paddingTop: spacing.m,
    paddingBottom: spacing.xl * 2
  },
  separator: {
    height: spacing.m
  }
})

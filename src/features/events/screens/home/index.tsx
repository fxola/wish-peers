import React from 'react'
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native'
import { AppButton } from '@/shared/components/app-button'
import { AppIconButton } from '@/shared/components/app-icon-button'
import { AppScreen } from '@/shared/components/app-screen'
import { AppText } from '@/shared/components/app-text'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { Router } from '@/shared/navigation/router'
import { spacing } from '@/shared/theme/colors'
import { EmptyEvents } from './components/no-events'
import { EventCard } from './components/event-card'
import { EventActionsModal } from './components/event-actions-modal'
import { useHomeController } from './hooks/use-home-controller'

export default function Home() {
  const { vm, actions } = useHomeController()
  const theme = useThemeColors()

  return (
    <AppScreen edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <AppText variant='heading' accessibilityRole='header'>
            WishPeers
          </AppText>
          {vm.hasEvents ? (
            <AppText variant='caption' color='textSecondary'>
              {vm.events.length} {vm.events.length === 1 ? 'celebration' : 'celebrations'}
            </AppText>
          ) : null}
        </View>

        {vm.hasEvents ? (
          <AppIconButton
            icon='plus'
            accessibilityLabel='Open event options'
            onPress={actions.openEventActions}
          />
        ) : null}
      </View>

      {vm.status === 'loading' ? (
        <View style={styles.state}>
          <ActivityIndicator color={theme.primary} />
        </View>
      ) : vm.status === 'error' ? (
        <View style={styles.state}>
          <AppText variant='subheading'>Couldn't load events</AppText>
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
          data={vm.events}
          keyExtractor={(event) => event.id}
          renderItem={({ item }) => <EventCard event={item} onPress={Router.goToEventDetail} />}
          contentContainerStyle={styles.content}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyEvents
              onCreateEvent={Router.goToCreateEvent}
              onJoinEvent={Router.goToJoinEvent}
            />
          }
        />
      )}
      <EventActionsModal
        visible={vm.eventActionsVisible}
        onClose={actions.closeEventActions}
        onCreateEvent={actions.createEvent}
        onJoinEvent={actions.joinEvent}
      />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.m,
    paddingHorizontal: 20,
    paddingTop: spacing.s,
    paddingBottom: spacing.m
  },
  headerText: {
    flexShrink: 1,
    gap: 2
  },
  content: {
    paddingHorizontal: 20,
    marginTop: spacing.l,
    paddingBottom: spacing.l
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

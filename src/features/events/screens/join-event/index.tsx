import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Controller } from 'react-hook-form'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'

import { AppScreen } from '@/shared/components/app-screen'
import { AppButton } from '@/shared/components/app-button'
import { AppText } from '@/shared/components/app-text'
import { colors, spacing } from '@/shared/theme/colors'
import { AppIcon } from '@/shared/components/app-icon'
import { AppIconButton } from '@/shared/components/app-icon-button'
import { AppTextInput } from '@/shared/components/app-textinput'
import { Router } from '@/shared/navigation/router'
import { useJoinEventController } from './hooks/use-join-event-controller'

export default function JoinEvent() {
  const { vm, actions } = useJoinEventController()

  return (
    <AppScreen>
      <View style={styles.header}>
        <AppIconButton
          icon='chevron-left'
          accessibilityLabel='Go back'
          size={24}
          onPress={Router.goBack}
        />
        <AppText variant='heading'>Join Event</AppText>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAwareScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps='handled'
        bottomOffset={spacing.xxl * 3}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <AppIcon name='ticket' size={26} customColor={colors.primary} />
          </View>

          <View style={styles.bannerTextContainer}>
            <AppText variant='subheading' customColor='#352255'>
              You're invited!
            </AppText>

            <AppText variant='label' color='textSecondary'>
              Paste the invite code your friend shared to join their celebration.
            </AppText>
          </View>
        </View>

        <Controller
          name='invite'
          control={vm.control}
          render={({ field, fieldState }) => (
            <AppTextInput
              ref={field.ref}
              label='Invite code'
              required
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              placeholder='Paste or type your invite code'
              autoCapitalize='none'
              autoCorrect={false}
              returnKeyType='done'
            />
          )}
        />

        <AppButton
          title='Paste from clipboard'
          icon='clipboard'
          variant='secondary'
          disabled={vm.isJoining}
          onPress={actions.paste}
        />

        <AppButton title='Join event' size='lg' loading={vm.isJoining} onPress={actions.join} />
      </KeyboardAwareScrollView>
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  flex: {
    flex: 1
  },
  header: {
    height: 56,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headerSpacer: {
    width: 40
  },
  content: {
    paddingHorizontal: spacing.l,
    paddingTop: spacing.m,
    paddingBottom: 40,
    gap: spacing.l
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.m,
    padding: spacing.m,
    borderRadius: spacing.m,
    backgroundColor: colors.primarySubtle
  },
  bannerIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.softLilac
  },
  bannerTextContainer: {
    flex: 1,
    gap: spacing.s
  }
})

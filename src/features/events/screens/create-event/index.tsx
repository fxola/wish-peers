import React from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Controller } from 'react-hook-form'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'

import { AppScreen } from '@/shared/components/app-screen'
import { AppButton } from '@/shared/components/app-button'
import { AppText } from '@/shared/components/app-text'
import { colors, spacing } from '@/shared/theme/colors'
import { AppIcon } from '@/shared/components/app-icon'
import { Router } from '@/shared/navigation/router'
import { AppDatePicker } from '@/shared/components/app-datepicker'
import { AppTextInput } from '@/shared/components/app-textinput'
import { useCreateEventController } from './hooks/use-create-event-controller'

export default function CreateEvent({}) {
  const { vm, actions } = useCreateEventController()

  return (
    <AppScreen>
      <View style={styles.header}>
        <Pressable
          onPress={Router.goBack}
          accessibilityRole='button'
          accessibilityLabel='Go back'
          style={styles.backButton}
        >
          <AppIcon name='chevron-left' size={24} />
        </Pressable>

        <AppText variant='heading'>Event Details</AppText>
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
            <AppIcon name='party-popper' size={26} customColor={colors.primary} />
          </View>

          <View style={[styles.bannerTextContainer]}>
            <AppText variant='subheading' customColor='#352255'>
              Let's celebrate!
            </AppText>

            <AppText variant='label' color='textSecondary'>
              Create your event, build a gift wishlist, and invite your friends.
            </AppText>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <AppText variant='body' style={styles.muted}>
            Tell us a little about your special day.
          </AppText>
        </View>
        <Controller
          name='name'
          control={vm.control}
          render={({ field, fieldState }) => (
            <AppTextInput
              ref={field.ref}
              label='Event name'
              required
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              placeholder='e.g. My Birthday Celebration'
              maxLength={80}
              returnKeyType='next'
            />
          )}
        />

        <Controller
          name='date'
          control={vm.control}
          render={({ field, fieldState }) => (
            <AppDatePicker
              label='Event date'
              placeholder='Choose a date'
              required
              value={field.value}
              onChange={(date) => {
                field.onChange(date)
                field.onBlur()
              }}
              error={fieldState.error?.message}
              minimumDate={new Date()}
            />
          )}
        />

        <Controller
          name='description'
          control={vm.control}
          render={({ field, fieldState }) => (
            <AppTextInput
              ref={field.ref}
              label='Description (optional)'
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              placeholder='Tell your friends a little about your celebration...'
              multiline
              numberOfLines={4}
              maxLength={300}
              showCounter
            />
          )}
        />

        <AppButton
          title='Create your event'
          size='lg'
          loading={vm.isSubmitting}
          onPress={actions.onSubmit}
        />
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.softLilac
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
  },
  sectionHeading: {
    gap: 6
  },
  muted: {
    opacity: 0.65
  }
})

import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Controller, type Control } from 'react-hook-form'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'

import { AppButton } from '@/shared/components/app-button'
import { AppIconButton } from '@/shared/components/app-icon-button'
import { AppModal } from '@/shared/components/app-modal'
import { AppText } from '@/shared/components/app-text'
import { AppTextInput } from '@/shared/components/app-textinput'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { spacing } from '@/shared/theme/colors'
import type { CreateGiftFormValues } from '../schema'

interface Props {
  visible: boolean
  isSubmitting: boolean
  control: Control<CreateGiftFormValues>
  onClose: () => void
  onSave: () => void
}

export function AddGiftModal({ visible, isSubmitting, control, onClose, onSave }: Props) {
  const theme = useThemeColors()

  return (
    <AppModal
      visible={visible}
      toggleModal={onClose}
      position='flex-end'
      containerStyle={{
        ...styles.sheet,
        backgroundColor: theme.background
      }}
    >
      <View style={styles.header}>
        <AppIconButton
          icon='x'
          accessibilityLabel='Close gift editor'
          size={22}
          onPress={onClose}
        />
        <AppText variant='heading'>Add a Gift</AppText>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAwareScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps='handled'
        bottomOffset={spacing.xxl}
        showsVerticalScrollIndicator={false}
      >
        <AppText variant='body' color='textSecondary'>
          Big or small, add something you'd love to unwrap.
        </AppText>

        <Controller
          name='name'
          control={control}
          render={({ field, fieldState }) => (
            <AppTextInput
              ref={field.ref}
              label='Gift name'
              required
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              placeholder='e.g. A new favorite book'
              maxLength={80}
            />
          )}
        />

        <Controller
          name='description'
          control={control}
          render={({ field, fieldState }) => (
            <AppTextInput
              ref={field.ref}
              label='A little detail (optional)'
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              placeholder='A favorite color, size, or anything good to know...'
              multiline
              numberOfLines={4}
              maxLength={300}
              showCounter
            />
          )}
        />

        <AppButton
          title='Add to wishlist'
          size='lg'
          icon='plus'
          loading={isSubmitting}
          onPress={onSave}
        />
      </KeyboardAwareScrollView>
    </AppModal>
  )
}

const styles = StyleSheet.create({
  sheet: {
    width: '100%',
    maxHeight: '90%',
    borderTopLeftRadius: spacing.l,
    borderTopRightRadius: spacing.l,
    overflow: 'hidden'
  },
  scroll: {
    flexGrow: 0
  },
  header: {
    minHeight: 56,
    paddingHorizontal: 20,
    paddingTop: spacing.m,
    paddingBottom: spacing.l,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.s
  },
  headerSpacer: {
    width: 40
  },
  content: {
    paddingHorizontal: spacing.l,
    paddingTop: spacing.l,
    paddingBottom: spacing.xl,
    gap: spacing.l
  }
})

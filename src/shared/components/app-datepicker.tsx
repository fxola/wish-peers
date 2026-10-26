import React, { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker'

import { AppText } from '@/shared/components/app-text'
import { AppIcon } from '@/shared/components/app-icon'
import { AppModal } from '@/shared/components/app-modal'
import { useThemeColors } from '@/shared/hooks/useThemeColors'
import { colors, spacing } from '@/shared/theme/colors'
import { isAndroid, isIOS } from '../constants'

interface Props {
  value: string
  onChange: (date: string) => void
  label: string
  placeholder: string
  error?: string
  minimumDate?: Date
  required?: boolean
}

function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function parseDate(value: string): Date {
  if (!value) return new Date()
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  return Number.isNaN(date.getTime()) ? new Date() : date
}

export function AppDatePicker({
  value,
  onChange,
  label,
  placeholder,
  error,
  minimumDate,
  required = false
}: Props) {
  const theme = useThemeColors()
  const [showIOSPicker, setShowIOSPicker] = useState(false)
  const minDate = minimumDate ?? new Date()

  const handleDateChange = (date?: Date) => {
    if (!date) return
    onChange(formatDate(date))
  }

  const openDatePicker = () => {
    if (isAndroid) {
      DateTimePickerAndroid.open({
        value: parseDate(value),
        mode: 'date',
        minimumDate: minDate,
        onChange: (event, date) => {
          if (event.type !== 'set' || !date) return

          handleDateChange(date)
        }
      })
      return
    }

    setShowIOSPicker(true)
  }

  return (
    <View style={styles.field}>
      {!!label && (
        <AppText variant='label'>
          {label}{' '}
          {required && (
            <AppText color='primary' variant='subheading'>
              *
            </AppText>
          )}
        </AppText>
      )}

      <Pressable
        onPress={openDatePicker}
        accessibilityRole='button'
        accessibilityLabel={`Choose ${label.toLowerCase()}`}
        style={[
          styles.dateInput,
          {
            backgroundColor: theme.background,
            borderColor: error ? colors.error : colors.border
          }
        ]}
      >
        <AppText variant='label' customColor={value ? theme.text : colors.muted}>
          {value || placeholder}
        </AppText>

        <AppIcon name='calendar-days' size={22} customColor={colors.primary} />
      </Pressable>

      {isIOS && (
        <AppModal
          visible={showIOSPicker}
          toggleModal={() => setShowIOSPicker(false)}
          position='center'
          containerStyle={styles.iosDatePicker}
        >
          <View>
            <DateTimePicker
              value={parseDate(value)}
              mode='date'
              display='spinner'
              minimumDate={minDate}
              onChange={(_, date) => handleDateChange(date)}
            />

            <Pressable onPress={() => setShowIOSPicker(false)} style={styles.dateDone}>
              <AppText color='background' variant='subheading'>
                Done
              </AppText>
            </Pressable>
          </View>
        </AppModal>
      )}

      {!!error && (
        <AppText variant='caption' customColor={colors.error}>
          {error}
        </AppText>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.s
  },
  dateInput: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: spacing.m,
    paddingHorizontal: spacing.m,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  iosDatePicker: {
    gap: spacing.s,
    borderRadius: spacing.l,
    height: 300,
    marginHorizontal: spacing.l,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center'
  },
  dateDone: {
    alignSelf: 'flex-end',
    marginTop: spacing.m,
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.s,
    backgroundColor: colors.primary,
    borderRadius: spacing.s
  }
})

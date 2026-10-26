import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert, Keyboard } from 'react-native'

import { createGiftSchema, type CreateGiftFormValues } from '../schema'
import { useCreateGiftMutation } from './use-create-gift-mutation'

export const useCreateGiftController = (eventId: string) => {
  const { mutateAsync, isPending } = useCreateGiftMutation()
  const [isVisible, setIsVisible] = useState(false)

  const { control, handleSubmit, reset } = useForm<CreateGiftFormValues>({
    resolver: zodResolver(createGiftSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      description: ''
    }
  })

  const open = () => {
    reset()
    setIsVisible(true)
  }

  const close = () => {
    Keyboard.dismiss()
    setIsVisible(false)
  }

  const save = async (values: CreateGiftFormValues) => {
    try {
      await mutateAsync({ eventId, ...values })
      close()
    } catch (error) {
      Alert.alert(
        'Unable to add gift',
        error instanceof Error ? error.message : 'Please try again.'
      )
    }
  }

  return {
    vm: {
      visible: isVisible,
      isSubmitting: isPending,
      control
    },
    actions: {
      open,
      close,
      save: handleSubmit(save)
    }
  }
}

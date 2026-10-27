import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Alert } from 'react-native'

import { Router } from '@/shared/navigation/router'
import { useCreateEventMutation } from './use-create-event-mutation'
import { CreateEventFormValues, createEventSchema } from '../../../schema'

export const useCreateEventController = () => {
  const { mutateAsync, isPending } = useCreateEventMutation()

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(createEventSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      date: '',
      description: ''
    }
  })

  const onSubmit = async (data: CreateEventFormValues) => {
    try {
      const event = await mutateAsync(data)
      Router.replaceEventDetail(event)
    } catch (error) {
      Alert.alert(
        'Unable to create event',
        error instanceof Error ? error.message : 'Please try again.'
      )
    }
  }

  return {
    vm: {
      isSubmitting: isPending,
      control
    },
    actions: {
      onSubmit: handleSubmit(onSubmit)
    }
  }
}

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { CreateEventFormValues, createEventSchema, Event } from '../../../schema'
import { Alert } from 'react-native'
import { useIPC } from '@/shared/ipc/context'
import { Router } from '@/shared/navigation/router'

export const useCreateEventController = () => {
  const ipc = useIPC()

  const {
    control,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({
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
      const event = await ipc.request<Event>('wishpeers:events.create', { ...data })
      Router.goToEventDetail(event)
    } catch (error) {
      Alert.alert(
        'Unable to create event',
        error instanceof Error ? error.message : 'Please try again.'
      )
    }
  }

  return {
    vm: {
      isSubmitting,
      control
    },
    actions: {
      onSubmit: handleSubmit(onSubmit)
    }
  }
}

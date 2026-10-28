import * as Clipboard from 'expo-clipboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Alert } from 'react-native'

import { Router } from '@/shared/navigation/router'
import { useAcceptInviteMutation } from './use-accept-invite-mutation'
import { JoinEventFormValues, joinEventSchema } from '../../../schema'

export const useJoinEventController = () => {
  const acceptInvite = useAcceptInviteMutation()

  const { control, handleSubmit, setValue } = useForm<JoinEventFormValues>({
    resolver: zodResolver(joinEventSchema),
    mode: 'onBlur',
    defaultValues: {
      invite: ''
    }
  })

  const paste = async () => {
    const code = await Clipboard.getStringAsync()

    if (!code.trim()) {
      Alert.alert('Nothing to paste', 'Your clipboard is empty.')
      return
    }

    setValue('invite', code.trim(), { shouldValidate: true })
  }

  const join = async (data: JoinEventFormValues) => {
    try {
      await acceptInvite.mutateAsync(data.invite)
    } catch (error) {
      Alert.alert(
        'Unable to join event',
        error instanceof Error ? error.message : 'Please try again.'
      )
      return
    }

    Router.goHome()
  }

  return {
    vm: {
      control,
      isJoining: acceptInvite.isPending
    },
    actions: {
      paste,
      join: handleSubmit(join)
    }
  }
}

import * as Clipboard from 'expo-clipboard'
import { useState } from 'react'
import { Alert } from 'react-native'

import { useCreateInviteMutation } from './use-create-invite-mutation'

export const useInviteController = (eventId: string, isOwner: boolean) => {
  const [visible, setVisible] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const createInvite = useCreateInviteMutation()

  const inviteCode = createInvite.data?.eventId === eventId ? createInvite.data.invite : undefined
  const copyButtonText = isCopied ? 'Copied to clipboard' : 'Copy invite code'

  const open = () => {
    if (!isOwner) return

    if (!createInvite.isPending) {
      createInvite.reset()
      setIsCopied(false)
    }
    setVisible(true)
  }

  const close = () => {
    setVisible(false)
  }

  const generate = () => {
    if (!isOwner || createInvite.isPending || inviteCode) return

    setIsCopied(false)
    createInvite.mutate(eventId, {
      onError: (error) => {
        Alert.alert(
          'Unable to generate invite',
          error instanceof Error ? error.message : 'Please try again.'
        )
      }
    })
  }

  const copy = async () => {
    if (!inviteCode || createInvite.isPending) {
      return
    }

    setIsCopied(false)

    try {
      const copied = await Clipboard.setStringAsync(inviteCode)
      if (!copied) {
        Alert.alert('Unable to copy invite code', 'Please try again.')
        return
      }
      setIsCopied(true)
    } finally {
    }
  }

  return {
    vm: {
      visible,
      inviteCode,
      isGenerating: createInvite.isPending,
      isCopied,
      copyButtonText
    },
    actions: {
      open,
      close,
      generate,
      copy
    }
  }
}

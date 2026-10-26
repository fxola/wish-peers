import { useMutation } from '@tanstack/react-query'

import { useIPC } from '@/shared/ipc/context'
import type { CreateGiftFormValues, Gift } from '../schema'

type CreateGiftInput = CreateGiftFormValues & { eventId: string }

export const useCreateGiftMutation = () => {
  const ipc = useIPC()

  return useMutation({
    mutationFn: ({ eventId, ...values }: CreateGiftInput) => {
      return ipc.request<Gift>('wishpeers:gifts.create', { eventId, ...values })
    }
  })
}

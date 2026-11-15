import { useMutation } from '@tanstack/react-query'

import { useIPC } from '@/shared/ipc/context'
import { queryClient } from '@/shared/query/query-client'
import { giftKeys } from '../query-keys'
import { GiftClaim } from '../schema'

export const useGiftClaimMutation = () => {
  const ipc = useIPC()

  const claim = useMutation({
    mutationFn: ({ eventId, giftId }: { eventId: string; giftId: string }) => {
      return ipc.request<GiftClaim>('wishpeers:gifts.claim', { eventId, giftId })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: giftKeys.list })
    }
  })
  return { claim }
}

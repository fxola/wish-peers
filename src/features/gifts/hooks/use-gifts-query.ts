import { useQuery } from '@tanstack/react-query'

import { useIPC } from '@/shared/ipc/context'
import { giftKeys } from '../query-keys'
import type { Gift, GiftClaim } from '../schema'

export const useGiftsQuery = (eventId: string) => {
  const ipc = useIPC()
  return useQuery({
    queryKey: [...giftKeys.list, eventId],
    queryFn: () => ipc.request<Gift[]>('wishpeers:gifts.list', { eventId }),
    enabled: !!eventId
  })
}

type ClaimsResponse = {
  claims: GiftClaim[]
  currentWriterId: string
}

export const useGiftClaimsQuery = (eventId: string) => {
  const ipc = useIPC()
  return useQuery({
    queryKey: [...giftKeys.listGiftClaims, eventId],
    queryFn: () => ipc.request<ClaimsResponse>('wishpeers:gifts.listClaims', { eventId }),
    enabled: !!eventId
  })
}

import { useQuery } from '@tanstack/react-query'

import { useIPC } from '@/shared/ipc/context'
import { giftKeys } from '../query-keys'
import type { Gift } from '../schema'

export const useGiftsQuery = (eventId: string) => {
  const ipc = useIPC()
  return useQuery({
    queryKey: [...giftKeys.list, eventId],
    queryFn: () => ipc.request<Gift[]>('wishpeers:gifts.list', { eventId }),
    enabled: !!eventId
  })
}

import { useQuery } from '@tanstack/react-query'

import { useIPC } from '@/shared/ipc/context'
import type { Event } from '../../../schema'
import { eventKeys } from '../../../query-keys'

export const useEventsQuery = (enabled = true) => {
  const ipc = useIPC()

  return useQuery({
    queryKey: eventKeys.list,
    queryFn: () => ipc.request<Event[]>('wishpeers:events.list'),
    enabled
  })
}

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useIPC } from '@/shared/ipc/context'
import { eventKeys } from '../../../query-keys'
import type { CreateEventFormValues, Event } from '../../../schema'

export const useCreateEventMutation = () => {
  const ipc = useIPC()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: CreateEventFormValues) => {
      return ipc.request<Event>('wishpeers:events.create', { ...values })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventKeys.list })
    }
  })
}

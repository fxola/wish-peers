import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useIPC } from '@/shared/ipc/context'
import { eventKeys } from '../../../query-keys'

export const useAcceptInviteMutation = () => {
  const ipc = useIPC()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (invite: string) => {
      return ipc.request<{ groupId: string }>('wishpeers:events.acceptInvite', { invite })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventKeys.list })
    }
  })
}

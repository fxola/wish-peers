import { useMutation } from '@tanstack/react-query'
import { useIPC } from '@/shared/ipc/context'

export const useCreateInviteMutation = () => {
  const ipc = useIPC()

  return useMutation({
    mutationFn: (eventId: string) => {
      return ipc.request<{ eventId: string; invite: string }>('wishpeers:events.createInvite', {
        eventId
      })
    }
  })
}

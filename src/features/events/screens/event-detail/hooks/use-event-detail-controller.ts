import { format, parseISO } from 'date-fns'
import { RouteProp, useRoute } from '@react-navigation/native'

import { useCreateGiftController } from '@/features/gifts/hooks/use-create-gift-controller'
import { RootStackParamList, ROUTES } from '@/shared/navigation/routes'
import { useGiftClaimsQuery, useGiftsQuery } from '@/features/gifts/hooks/use-gifts-query'
import { useMemo } from 'react'
import { useInviteController } from './use-invite-controller'
import { useGiftClaimMutation } from '@/features/gifts/hooks/use-gift-claim-mutation'
import { getGiftStatus } from '@/features/gifts/mappers/gift-status'
import { Alert } from 'react-native'

type WishListStatus = 'ready' | 'loading' | 'error'

export const useEventDetailController = () => {
  const route = useRoute<RouteProp<RootStackParamList, typeof ROUTES.EVENT_DETAIL>>()
  const { event } = route.params
  const isOwner = event.isOwner
  const addGift = useCreateGiftController(event.id)
  const { claim } = useGiftClaimMutation()
  const invite = useInviteController(event.id, isOwner)
  const { data, isPending, error, isFetching, isError, refetch } = useGiftsQuery(event.id)
  const { data: claimsResult } = useGiftClaimsQuery(event.id)

  const gifts = useMemo(() => {
    const result = (data ?? []).map((g) => ({
      ...g,
      status: getGiftStatus(g.id, claimsResult?.claims ?? [], claimsResult?.currentWriterId ?? '')
    }))
    return result
  }, [data, getGiftStatus, claimsResult])

  const emptyText = isOwner
    ? "Add a gift you'd love and give your friends a little inspiration."
    : 'No gift has been added yet. Check back later.'

  const getStatus = (): WishListStatus => {
    if (gifts.length > 0) return 'ready'
    if (isPending || isFetching) return 'loading'
    if (isError) return 'error'
    return 'ready'
  }

  const getErrorMessage = () => {
    if (!error) return null
    if (error instanceof Error) return error.message
    return 'Unable to load events'
  }

  const retry = () => {
    refetch()
  }

  const claimGift = (giftId: string, eventId: string) => {
    claim.mutate(
      { eventId, giftId },
      {
        onError: (error) => {
          Alert.alert(
            'Unable to claim Gift',
            error instanceof Error ? error.message : 'Please try again.'
          )
        }
      }
    )
  }

  const releaseGift = (id: string) => {}

  return {
    vm: {
      event: {
        ...event,
        date: format(parseISO(event.date), 'EEEE, MMMM d, yyyy')
      },
      gifts: gifts,
      giftCount: gifts.length,
      isOwner,
      invite: invite.vm,
      emptyText,
      addGift: addGift.vm,
      status: getStatus(),
      error: getErrorMessage()
    },
    actions: {
      openInvite: invite.actions.open,
      closeInvite: invite.actions.close,
      generateInvite: invite.actions.generate,
      copyInvite: invite.actions.copy,
      addGift: addGift.actions.open,
      closeaddGift: addGift.actions.close,
      saveGift: addGift.actions.save,
      retry,
      claimGift,
      releaseGift
    }
  }
}

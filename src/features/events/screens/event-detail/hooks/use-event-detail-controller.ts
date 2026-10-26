import { format, parseISO } from 'date-fns'
import { RouteProp, useRoute } from '@react-navigation/native'

import { useCreateGiftController } from '@/features/gifts/hooks/use-create-gift-controller'
import { RootStackParamList, ROUTES } from '@/shared/navigation/routes'

export interface WishlistGift {
  id: string
  name: string
  description: string
  status: 'available' | 'pending_sync' | 'mine' | 'other' | 'conflicted'
}

const gifts: WishlistGift[] = [
  {
    id: '01',
    name: 'Sony headphones',
    description: 'For my favorite playlists and a little peace and quiet.',
    status: 'available'
  },
  {
    id: '02',
    name: 'Perfume gift set',
    description: 'Something floral, fresh, and a little bit special.',
    status: 'mine'
  },
  {
    id: '03',
    name: 'Kindle Paperwhite',
    description: 'One small home for my very long reading list.',
    status: 'other'
  },
  {
    id: '04',
    name: 'A handmade coffee mug',
    description: 'A cozy little upgrade for my morning coffee ritual.',
    status: 'conflicted'
  },
  {
    id: '05',
    name: 'A candle for slow evenings',
    description: 'Something warm and woody for the quieter nights.',
    status: 'pending_sync'
  }
]

export const useEventDetailController = () => {
  const route = useRoute<RouteProp<RootStackParamList, typeof ROUTES.EVENT_DETAIL>>()
  const { event } = route.params
  const isOwner = event.isOwner
  const addGift = useCreateGiftController(event.id)
  const emptyText = isOwner
    ? "Add a gift you'd love and give your friends a little inspiration."
    : 'No gift has been added yet. Check back later.'

  const claimGift = (id: string) => {}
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
      emptyText,
      addGift: addGift.vm
    },
    actions: {
      addGift: addGift.actions.open,
      closeaddGift: addGift.actions.close,
      saveGift: addGift.actions.save,
      claimGift,
      releaseGift
    }
  }
}

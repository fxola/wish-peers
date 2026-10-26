import { format, parseISO } from 'date-fns'
import { RouteProp, useRoute } from '@react-navigation/native'
import { RootStackParamList, ROUTES } from '@/shared/navigation/routes'

export type PreviewRole = 'owner' | 'contributor'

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
  const { id } = route.params
  console.log({ id })

  const addGift = () => {}
  const claimGift = (id: string) => {}
  const releaseGift = (id: string) => {}
  const isOwner = false
  const emptyText = isOwner
    ? "Add a gift you'd love and give your friends a little inspiration."
    : 'No gift has been added yet. Check back later.'

  return {
    vm: {
      event: {
        id: '022',
        name: "Bolu's Birthday",
        date: format(parseISO('2026-11-14'), 'EEEE, MMMM d, yyyy'),
        description: 'Another trip around the sun!',
        ownerId: '33333',
        createdAt: '2020-20-01'
      },
      gifts: gifts,
      giftCount: gifts.length,
      isOwner,
      emptyText
    },
    actions: {
      addGift,
      claimGift,
      releaseGift
    }
  }
}

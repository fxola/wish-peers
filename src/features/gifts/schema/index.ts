import { z } from 'zod'

export const createGiftSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Gift name must be at least 2 characters')
    .max(80, 'Gift name cannot exceed 80 characters'),

  description: z.string().trim().max(300, 'Description cannot exceed 300 characters')
})

export type CreateGiftFormValues = z.infer<typeof createGiftSchema>

export interface Gift {
  id: string
  eventId: string
  name: string
  description: string
  status: 'available' | 'pending_sync' | 'mine' | 'other' | 'conflicted'
  createdAt: string
}

export interface GiftClaim {
  id: string
  eventId: string
  giftId: string
  claimedBy: string
  createdAt: string
}

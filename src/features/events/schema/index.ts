import { z } from 'zod'

export const createEventSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Event name must be at least 3 characters')
    .max(80, 'Event name cannot exceed 80 characters'),

  date: z
    .string()
    .date('Choose a valid date')
    .refine(
      (dateStr) => {
        const inputDate = new Date(dateStr)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        return inputDate >= today
      },
      { message: 'Event date cannot be in the past' }
    ),

  description: z.string().trim().max(300, 'Description cannot exceed 300 characters')
})

export type CreateEventFormValues = z.infer<typeof createEventSchema>

export const joinEventSchema = z.object({
  invite: z
    .string()
    .trim()
    .min(1, 'Invite code is required')
    .length(106, 'Invite code must be 106 characters')
})

export type JoinEventFormValues = z.infer<typeof joinEventSchema>

export interface Event {
  id: string
  name: string
  description?: string
  ownerId: string
  isOwner: boolean
  date: string
  createdAt: string
}

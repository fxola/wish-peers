import { useMemo } from 'react'
import { useIsFocused } from '@react-navigation/native'
import { format, parseISO } from 'date-fns'

import { useEventsQuery } from './use-events-query'
import type { Event } from '../../../schema'

export interface HomeEvent extends Event {
  dateLabel: string
  roleLabel: string
}

type HomeScreenStatus = 'loading' | 'error' | 'ready'

const toHomeEvent = (event: Event): HomeEvent => ({
  ...event,
  dateLabel: format(parseISO(event.date), 'EEE, MMM d, yyyy'),
  roleLabel: event.isOwner ? 'Your celebration' : "You're invited"
})

export const useHomeController = () => {
  const isFocused = useIsFocused()
  const { data, error, isError, isFetching, isPending, refetch } = useEventsQuery(isFocused)

  const events = useMemo(() => (data ?? []).map(toHomeEvent), [data])
  const hasEvents = events.length > 0

  const getStatus = (): HomeScreenStatus => {
    if (hasEvents) return 'ready'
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

  return {
    vm: {
      events,
      status: getStatus(),
      error: getErrorMessage(),
      hasEvents
    },
    actions: {
      retry
    }
  }
}

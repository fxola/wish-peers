export const OPERATIONS = [
  'wishpeers:events.create',
  'wishpeers:events.list',
  'wishpeers:gifts.create',
  'wishpeers:gifts.list',
  'wishpeers:gifts.claim',
  'wishpeers:gifts.listClaims',
  'wishpeers:events.createInvite',
  'wishpeers:events.acceptInvite'
] as const
export const NOTIFICATIONS = ['wishpeers:events.changed'] as const

export type IPCOperation = (typeof OPERATIONS)[number]
export type IPCEventOperation = (typeof NOTIFICATIONS)[number]

export type IPCRequest<T = unknown> = {
  id: string
  type: 'request'
  operation: IPCOperation
  payload: T
}

export type IPCResponse<T = unknown> =
  | {
      id: string
      type: 'response'
      operation: IPCOperation
      success: true
      data: T
    }
  | {
      id: string
      type: 'response'
      operation: IPCOperation
      success: false
      error: {
        code: string
        message: string
      }
    }

export type IPCNotification<T = unknown> = {
  type: 'notification'
  operation: IPCEventOperation
  payload: T
}

export type IPCMessage = IPCRequest | IPCResponse | IPCNotification

export const isIPCMessage = (message: any): message is IPCMessage => {
  if (!message?.operation?.startsWith('wishpeers:')) {
    return false
  }

  const isRequest = message?.type === 'request'
  const isResponse = message?.type === 'response'
  const isNotification = message?.type === 'notification'

  if (!isRequest && !isResponse && !isNotification) {
    return false
  }

  return true
}

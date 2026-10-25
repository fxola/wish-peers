import { isIPCMessage, type IPCOperation, type IPCRequest } from './protocol'

type PendingRequest = {
  resolve: (data: any) => void
  reject: (error: Error) => void
}

export class IPCClient {
  private pending = new Map<string, PendingRequest>()
  private listeners = new Set<(message: any) => void>()
  private id = 0

  constructor(private send: (message: string) => void) {}

  request<T>(operation: IPCOperation, payload: object = {}): Promise<T> {
    const id = String(++this.id)

    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject })
      const message: IPCRequest = {
        id,
        type: 'request',
        operation,
        payload
      }

      try {
        this.send(JSON.stringify(message))
      } catch (error) {
        this.pending.delete(id)
        reject(error)
      }
    })
  }

  handleMessage(message: any) {
    const validIPCMessage = isIPCMessage(message)
    if (!validIPCMessage) {
      return
    }

    if (message.type === 'response') {
      const request = this.pending.get(message.id)
      if (!request) return

      this.pending.delete(message.id)

      if (message.success) {
        request.resolve(message.data)
      } else {
        request.reject(new Error(message.error?.message ?? 'Request failed'))
      }

      return
    }

    if (message.type === 'notification') {
      this.listeners.forEach((listener) => listener(message))
    }
  }

  subscribe(listener: (message: any) => void) {
    this.listeners.add(listener)

    return () => this.listeners.delete(listener)
  }

  dispose() {
    for (const request of this.pending.values()) {
      request.reject(new Error('IPC connection closed'))
    }

    this.pending.clear()
    this.listeners.clear()
  }
}

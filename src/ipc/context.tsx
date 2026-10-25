import { createContext, useContext, type ReactNode } from 'react'

import type { IPCClient } from './client'

const IPCContext = createContext<IPCClient | null>(null)

export function IPCProvider({ client, children }: { client: IPCClient; children: ReactNode }) {
  return <IPCContext.Provider value={client}>{children}</IPCContext.Provider>
}

export function useIPC() {
  const client = useContext(IPCContext)

  if (!client) {
    throw new Error('IPCClient is not available')
  }

  return client
}

/* global __DEV__ */

import { useIPCFramedStream } from './hooks/useIPCFramedStream'
import { UpdaterProvider } from './hooks/useUpdater'
import { IPCProvider } from './ipc/context'
import UpdaterScreen from './screens/updater-screen'

const Root = () => {
  const client = useIPCFramedStream()

  if (!client) {
    return null
  }

  return (
    <IPCProvider client={client}>
      <UpdaterScreen />
    </IPCProvider>
  )
}

export default function App() {
  return (
    <UpdaterProvider>
      <Root />
    </UpdaterProvider>
  )
}

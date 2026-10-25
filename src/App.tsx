/* global __DEV__ */

import { useIPCFramedStream } from './hooks/useIPCFramedStream'
import { UpdaterProvider } from './hooks/useUpdater'
import UpdaterScreen from './screens/updater-screen'

const Root = () => {
  useIPCFramedStream()
  return <UpdaterScreen />
}

export default function App() {
  return (
    <UpdaterProvider>
      <Root />
    </UpdaterProvider>
  )
}

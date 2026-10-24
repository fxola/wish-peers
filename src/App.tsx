/* global __DEV__ */

import { useIPCFramedStream } from './hooks/useIPCFramedStream'
import UpdaterScreen from './screens/updater-screen'

export default function App() {
  useIPCFramedStream()

  return <UpdaterScreen />
}

/* global __DEV__ */

import { useIPCFramedStream } from './shared/hooks/useIPCFramedStream'
import { UpdaterProvider } from './shared/hooks/useUpdater'
import { IPCProvider } from './shared/ipc/context'
import CreateEvent from './screens/create-event'
import UpdaterScreen from './screens/updater-screen'
import { useFonts } from 'expo-font'
import { LuckiestGuy_400Regular } from '@expo-google-fonts/luckiest-guy'
import { PTSansCaption_400Regular } from '@expo-google-fonts/pt-sans-caption'

const Root = () => {
  const client = useIPCFramedStream()

  if (!client) {
    return null
  }

  return (
    <IPCProvider client={client}>
      <CreateEvent />
    </IPCProvider>
  )
}

export default function App() {
  const [fontsLoaded] = useFonts({
    LuckiestGuy_400Regular,
    PTSansCaption_400Regular
  })

  if (!fontsLoaded) {
    return null
  }

  return (
    <UpdaterProvider>
      <Root />
    </UpdaterProvider>
  )
}

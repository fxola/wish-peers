/* global __DEV__ */

import { useIPCFramedStream } from './shared/hooks/useIPCFramedStream'
import { UpdaterProvider } from './shared/hooks/useUpdater'
import { IPCProvider } from './shared/ipc/context'
import { useFonts } from 'expo-font'
import { LuckiestGuy_400Regular } from '@expo-google-fonts/luckiest-guy'
import { PTSansCaption_400Regular } from '@expo-google-fonts/pt-sans-caption'
import { NavigationContainer } from '@react-navigation/native'
import { AppNavigator } from './shared/navigation/app-navigator'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { KeyboardProvider } from 'react-native-keyboard-controller'
import { Router } from './shared/navigation/router'

const Root = () => {
  const client = useIPCFramedStream()

  if (!client) {
    return null
  }

  return (
    <IPCProvider client={client}>
      <AppNavigator />
    </IPCProvider>
  )
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    LuckiestGuy_400Regular,
    PTSansCaption_400Regular
  })

  if (!fontsLoaded && !fontError) {
    return null
  }

  if (fontError) {
    throw fontError
  }

  return (
    <SafeAreaProvider>
      <KeyboardProvider>
        <UpdaterProvider>
          <NavigationContainer ref={Router.ref}>
            <Root />
          </NavigationContainer>
        </UpdaterProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  )
}

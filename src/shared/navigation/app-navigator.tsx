import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../../features/events/screens/home'
import CreateEvent from '../../features/events/screens/create-event'
import EventDetail from '../../features/events/screens/event-detail'
import JoinEvent from '../../features/events/screens/join-event'
import UpdateApp from '../../screens/updater-screen'

import { ROUTES, RootStackParamList } from './routes'

const Stack = createNativeStackNavigator<RootStackParamList>()

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.HOME}
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name={ROUTES.HOME} component={Home} />
      <Stack.Screen name={ROUTES.CREATE_EVENT} component={CreateEvent} />
      <Stack.Screen name={ROUTES.EVENT_DETAIL} component={EventDetail} />
      <Stack.Screen name={ROUTES.JOIN_EVENT} component={JoinEvent} />
      <Stack.Screen name={ROUTES.UPDATE_APP} component={UpdateApp} />
    </Stack.Navigator>
  )
}

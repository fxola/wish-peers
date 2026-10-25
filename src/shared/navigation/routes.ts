export const ROUTES = {
  HOME: 'Home',
  CREATE_EVENT: 'CreateEvent',
  JOIN_EVENT: 'JoinEvent',
  UPDATE_APP: 'UpdateApp'
} as const

export type RootStackParamList = {
  [ROUTES.HOME]: undefined
  [ROUTES.CREATE_EVENT]: undefined
  [ROUTES.JOIN_EVENT]: undefined
  [ROUTES.UPDATE_APP]: undefined
}

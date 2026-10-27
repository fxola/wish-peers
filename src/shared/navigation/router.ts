import { createNavigationContainerRef, StackActions } from '@react-navigation/native'
import type { Event } from '../../features/events/schema'
import { ROUTES, RootStackParamList } from './routes'

class NavigationRouter {
  readonly ref = createNavigationContainerRef<RootStackParamList>()

  private get isReady(): boolean {
    return this.ref.isReady()
  }

  goHome = () => {
    if (!this.isReady) return
    this.ref.navigate(ROUTES.HOME)
  }

  goToCreateEvent = () => {
    if (!this.isReady) return
    this.ref.navigate(ROUTES.CREATE_EVENT)
  }

  goToEventDetail = (event: Event) => {
    if (!this.isReady) return
    this.ref.navigate(ROUTES.EVENT_DETAIL, { event })
  }

  replaceEventDetail = (event: Event) => {
    if (!this.isReady) return

    this.ref.dispatch(StackActions.replace(ROUTES.EVENT_DETAIL, { event }))
  }

  goToJoinEvent = () => {
    if (!this.isReady) return
    this.ref.navigate(ROUTES.JOIN_EVENT)
  }

  goBack = () => {
    if (!this.isReady || !this.ref.canGoBack()) return
    this.ref.goBack()
  }
}

export const Router = new NavigationRouter()

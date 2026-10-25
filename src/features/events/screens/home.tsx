import { StyleSheet } from 'react-native'
import { AppText } from '@/shared/components/app-text'
import { colors } from '@/shared/theme/colors'
import { AppScreen } from '@/shared/components/app-screen'
import { EmptyEvents } from '../components/no-events'
import { Router } from '@/shared/navigation/router'

interface Props {}

const Home = ({}: Props) => {
  return (
    <AppScreen style={styles.container}>
      <AppText variant='heading'>WishPeers</AppText>
      <EmptyEvents onCreateEvent={Router.goToCreateEvent} onJoinEvent={Router.goToJoinEvent} />
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 24,
    paddingHorizontal: 20
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 5
  }
})
export default Home

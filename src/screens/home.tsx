import { View, StyleSheet, Pressable } from 'react-native'
import { AppText } from '../shared/components/app-text'
import { Router } from '../shared/navigation/router'
import { colors } from '../shared/theme/colors'

interface Props {}

const Home = ({}: Props) => {
  return (
    <View style={styles.container}>
      <AppText variant='display'>WishPeers</AppText>
      <Pressable style={styles.button} onPress={Router.goToCreateEvent}>
        <AppText variant='subheading' color='background'>
          Create Event
        </AppText>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center'
  }
})
export default Home

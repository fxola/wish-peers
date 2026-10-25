import { useColorScheme } from 'react-native'
import { colors } from '../theme/colors'

export function useThemeColors() {
  const colorScheme = useColorScheme()

  return colorScheme === 'dark' ? colors.themes.dark : colors.themes.light
}

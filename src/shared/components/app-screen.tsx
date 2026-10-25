import React, { ReactNode } from 'react'
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native'
import { SafeAreaView, Edge } from 'react-native-safe-area-context'
import { useThemeColors } from '../hooks/useThemeColors'

interface Props {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  edges?: Edge[]
  backgroundColor?: string
}

export function AppScreen({ children, style, backgroundColor, edges = ['top', 'bottom'] }: Props) {
  const theme = useThemeColors()

  const background = backgroundColor ?? theme.background
  return (
    <SafeAreaView edges={edges} style={[styles.container, { backgroundColor: background }]}>
      <View style={[styles.content, style, { backgroundColor: background }]}>{children}</View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    flex: 1
  }
})

import { BlurView } from 'expo-blur'
import React from 'react'
import { Modal, Pressable, StyleSheet, View, ViewStyle } from 'react-native'
import Animated, { Easing, SlideInDown, SlideOutDown } from 'react-native-reanimated'
import { isAndroid } from '../constants'

interface Props {
  visible: boolean
  toggleModal: () => void
  children: React.ReactNode
  position: 'center' | 'flex-end' | 'flex-start'
  containerStyle: ViewStyle
}

export const AppModal = ({ visible, toggleModal, children, position, containerStyle }: Props) => {
  return (
    <Modal visible={visible} transparent animationType='fade' onRequestClose={toggleModal}>
      <View style={[styles.container, { justifyContent: position }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={toggleModal}>
          <BlurView
            intensity={isAndroid ? 20 : 30}
            tint='dark'
            style={StyleSheet.absoluteFill}
            blurMethod='dimezisBlurView'
          />
        </Pressable>
        <Animated.View
          style={containerStyle}
          entering={SlideInDown.duration(100).easing(Easing.out(Easing.cubic))}
          exiting={SlideOutDown.duration(240).easing(Easing.out(Easing.cubic))}
        >
          {children}
        </Animated.View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  modalContent: {
    width: '100%'
  }
})

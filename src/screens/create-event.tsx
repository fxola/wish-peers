import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useIPC } from '../ipc/context'

const CreateEvent = () => {
  const ipc = useIPC()
  const [result, setResult] = useState('Not tested')

  const testIPC = async () => {
    setResult('Sending...')

    try {
      const response = await ipc.request<{
        message: string
      }>('wishpeers:events.create', {
        message: 'Hello from React Native'
      })

      setResult(response.message)
    } catch (error) {
      setResult(error instanceof Error ? error.message : 'Request failed')
    }
  }
  return (
    <View style={styles.container}>
      <Text>CreateEvent</Text>
      <Pressable onPress={testIPC} style={styles.button}>
        <Text style={{ color: 'white' }}>Test IPC</Text>
      </Pressable>
      <Text style={{ marginTop: 16 }}>{result}</Text>
    </View>
  )
}

export default CreateEvent

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  button: {
    padding: 20,
    backgroundColor: 'blue'
  }
})

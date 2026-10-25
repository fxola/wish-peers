import { Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { version } from '../../package.json'
import { useUpdater } from '../shared/hooks/useUpdater'
import { LinearGradient } from 'expo-linear-gradient'
import { StatusBar } from 'expo-status-bar'

export default function UpdaterScreen() {
  const { status, error, shouldReload, setError, setStatus, applyUpdate } = useUpdater()

  const title =
    status === 'updating'
      ? 'UPDATING...'
      : status === 'updated' || status === 'applying'
        ? 'Update ready!'
        : status === 'incompatible'
          ? `Update available on the ${Platform.OS === 'ios' ? 'App Store' : 'Play Store'}`
          : status === 'failed'
            ? error
            : `v${version}`

  return (
    <LinearGradient
      colors={['#21c437', '#0e4f15']}
      end={{ x: 1, y: 1 }}
      start={{ x: 0, y: 0 }}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {(status === 'updated' || status === 'applying') && (
          <Pressable
            disabled={status === 'applying' || !applyUpdate}
            onPress={() => {
              setStatus('applying')
              try {
                shouldReload.current = true
                applyUpdate?.()
              } catch (err) {
                shouldReload.current = false
                setError(`Update failed: ${err instanceof Error ? err.message : String(err)}`)
                setStatus('failed')
              }
            }}
            style={({ pressed }) => [
              styles.updateButton,
              (pressed || status === 'applying') && styles.updateButtonActive
            ]}
          >
            <Text style={styles.updateButtonText}>
              {status === 'applying' ? 'Updating...' : 'Apply update'}
            </Text>
          </Pressable>
        )}
      </View>
      <StatusBar style='light' />
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  content: {
    alignItems: 'center'
  },
  title: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4
  },
  updateButton: {
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 8,
    backgroundColor: '#008000'
  },
  updateButtonActive: {
    backgroundColor: '#adff2f'
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 18
  }
})

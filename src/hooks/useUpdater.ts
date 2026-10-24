import { useRef, useState } from 'react'
import { reloadAppAsync } from 'expo-modules-core'

export const useUpdater = () => {
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [applyUpdate, setApplyUpdate] = useState<(() => void) | null>(null)

  const shouldReload = useRef(false)

  const updaterPipeFrames = [
    'updating',
    'updated',
    'minver-required',
    'pear:updateFailed',
    'pear:updateApplied'
  ]

  const updaterHandler = (parsedData: string) => {
    if (parsedData === 'updating') {
      setStatus('updating')
      return
    }

    if (parsedData === 'updated') {
      setStatus('updated')
      return
    }

    if (parsedData === 'minver-required') {
      setStatus('incompatible')
      return
    }

    if (parsedData.startsWith('pear:updateFailed')) {
      shouldReload.current = false
      setError(parsedData.slice('pear:updateFailed '.length) || 'Update failed')
      setStatus('failed')
      return
    }

    if (parsedData === 'pear:updateApplied') {
      if (shouldReload.current) {
        reloadAppAsync('Pear update applied').catch((err) => {
          setError(`Reload failed: ${err instanceof Error ? err.message : String(err)}`)
          setStatus('failed')
        })
        return
      }

      setStatus('')
      return
    }
  }

  return {
    status,
    error,
    shouldReload,
    updaterPipeFrames,
    setError,
    setStatus,
    applyUpdate,
    setApplyUpdate,
    updaterHandler
  }
}

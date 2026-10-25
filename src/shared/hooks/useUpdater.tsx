import { createContext, ReactNode, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { reloadAppAsync } from 'expo-modules-core'

const updaterPipeFrames = [
  'updating',
  'updated',
  'minver-required',
  'pear:updateFailed',
  'pear:updateApplied'
]

const useUpdaterState = () => {
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [applyUpdate, setApplyUpdate] = useState<(() => void) | null>(null)

  const shouldReload = useRef(false)

  const updaterHandler = useCallback((parsedData: string) => {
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
  }, [])

  return useMemo(
    () => ({
      status,
      error,
      shouldReload,
      updaterPipeFrames,
      setError,
      setStatus,
      applyUpdate,
      setApplyUpdate,
      updaterHandler
    }),
    [status, error, applyUpdate, updaterHandler]
  )
}

export type UpdaterState = ReturnType<typeof useUpdaterState>

const UpdaterContext = createContext<UpdaterState | null>(null)

export function UpdaterProvider({ children }: { children: ReactNode }) {
  const updater = useUpdaterState()
  return <UpdaterContext.Provider value={updater}>{children}</UpdaterContext.Provider>
}

export function useUpdater(): UpdaterState {
  const updater = useContext(UpdaterContext)
  if (updater === null) {
    throw new Error('useUpdater must be used within <UpdaterProvider>')
  }
  return updater
}

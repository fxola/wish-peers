import { useEffect, useState } from 'react'
import PearRuntime from 'pear-mobile'

import FramedStream from 'framed-stream'
import b4a from 'b4a'
import bundle from '../../worker.bundle.js'
import { version, upgrade, name, productName } from '../../../package.json'
import { useUpdater } from './useUpdater'
import { IPCClient } from '../ipc/client'
const appName = productName ?? name

export const useIPCFramedStream = () => {
  const { updaterPipeFrames, updaterHandler, setApplyUpdate } = useUpdater()
  const [client, setClient] = useState<IPCClient | null>(null)

  useEffect(() => {
    const IPC = PearRuntime.run('/worker.bundle', bundle, [
      (!__DEV__).toString(),
      version,
      upgrade,
      appName
    ])
    const pipe = new FramedStream(IPC)
    const ipcClient = new IPCClient((message) => pipe.write(message))

    setApplyUpdate(() => () => pipe.write('pear:applyUpdate'))

    pipe.on('data', (data) => {
      const parsed = b4a.toString(data)

      if (updaterPipeFrames.includes(parsed)) {
        updaterHandler(parsed)
        return
      }

      try {
        const message = JSON.parse(parsed)
        ipcClient.handleMessage(message)
      } catch (e) {
        console.log('[React Native] Parse error:', e)
      }
    })

    pipe.on('error', (err) => console.error(err))

    setClient(ipcClient)

    return () => {
      ipcClient.dispose()
      pipe.destroy()
    }
  }, [])

  return client
}

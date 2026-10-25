import { useEffect } from 'react'
import PearRuntime from 'pear-mobile'

import FramedStream from 'framed-stream'
import b4a from 'b4a'
import bundle from '../worker.bundle.js'
import { version, upgrade, name, productName } from '../../package.json'
import { useUpdater } from './useUpdater'
const appName = productName ?? name

export const useIPCFramedStream = () => {
  const { updaterPipeFrames, updaterHandler, setApplyUpdate } = useUpdater()

  useEffect(() => {
    const IPC = PearRuntime.run('/worker.bundle', bundle, [
      (!__DEV__).toString(),
      version,
      upgrade,
      appName
    ])
    const pipe = new FramedStream(IPC)

    setApplyUpdate(() => () => pipe.write('pear:applyUpdate'))

    pipe.on('data', (data) => {
      const parsed = b4a.toString(data)

      if (updaterPipeFrames.includes(parsed)) {
        updaterHandler(parsed)
        return
      }
    })

    pipe.on('error', (err) => console.error(err))

    return () => {
      pipe.destroy()
    }
  }, [])
}

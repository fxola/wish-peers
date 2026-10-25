/** @typedef {import('../src/shared/ipc/protocol').IPCOperation} IPCOperation */

/**
 * @type {Partial<Record<IPCOperation, (payload: any) => Promise<any>>>}
 */
const handlers = {
  'wishpeers:events.create': async (payload) => {
    return {
      message: `Pong from Bare worker!, with payload: ${JSON.stringify(payload, null, 2)}`
    }
  }
}
module.exports = { handlers }

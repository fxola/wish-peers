/** @typedef {import('../src/shared/ipc/protocol').IPCOperation} IPCOperation */

/**
 * @param {{
 *   events: import('./application/event').EventService,
 *   gifts: import('./application/gift').GiftService
 * }} useCases
 */
function createHandlers(useCases) {
  /** @type {Partial<Record<IPCOperation, (payload: any) => Promise<any>>>} */
  return {
    'wishpeers:events.create': (payload) => {
      return useCases.events.create(payload)
    },
    'wishpeers:events.list': () => {
      return useCases.events.list()
    },
    'wishpeers:gifts.create': (payload) => {
      return useCases.gifts.create(payload)
    }
  }
}

module.exports = { createHandlers }

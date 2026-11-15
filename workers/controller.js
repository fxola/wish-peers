/** @typedef {import('../src/shared/ipc/protocol').IPCOperation} IPCOperation */

/**
 * @param {{
 *   events: import('./application/event').EventService,
 *   gifts: import('./application/gift').GiftService
 *   invites: import('./application/invite').InviteService
 * }} useCases
 *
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
    },
    'wishpeers:gifts.list': (payload) => {
      return useCases.gifts.list(payload)
    },
    'wishpeers:gifts.claim': (payload) => {
      return useCases.gifts.claim(payload)
    },
    'wishpeers:gifts.listClaims': (payload) => {
      return useCases.gifts.listClaims(payload)
    },
    'wishpeers:events.createInvite': async (payload) => {
      return useCases.invites.create(payload)
    },
    'wishpeers:events.acceptInvite': (payload) => {
      return useCases.invites.accept(payload)
    }
  }
}

module.exports = { createHandlers }

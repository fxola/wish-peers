const b4a = require('b4a')
const path = require('bare-path')
const Autopass = require('autopass')
const Corestore = require('corestore')

const { EventRepository } = require('./infra/event-repository')
const { GiftRepository } = require('./infra/gift-repository')
const { EventService } = require('./application/event')
const { GiftService } = require('./application/gift')
const { createHandlers } = require('./controller')

async function bootstrap(pearStorage) {
  const wishPeerStore = new Corestore(path.join(pearStorage, 'wishpeer'))
  const autoPassInstance = new Autopass(wishPeerStore)

  try {
    await autoPassInstance.ready()
    const ownerId = b4a.toString(autoPassInstance.writerKey, 'hex')

    const eventRepository = new EventRepository(autoPassInstance)
    const giftRepository = new GiftRepository(autoPassInstance)

    const eventService = new EventService(eventRepository, ownerId)
    const giftService = new GiftService(giftRepository, eventRepository, ownerId)

    const handlers = createHandlers({
      events: eventService,
      gifts: giftService
    })

    return {
      handlers,
      async close() {
        await autoPassInstance.close()
        await wishPeerStore.close()
      }
    }
  } catch (error) {
    await Promise.allSettled([autoPassInstance.close(), wishPeerStore.close()])
    throw error
  }
}

module.exports = { bootstrap }

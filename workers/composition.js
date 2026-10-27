const b4a = require('b4a')

const { AutoPassManager } = require('./infra/autopass-manager')
const { GroupRegistry } = require('./infra/group-registry')
const { EventRepository } = require('./infra/event-repository')
const { GiftRepository } = require('./infra/gift-repository')
const { EventService } = require('./application/event')
const { GiftService } = require('./application/gift')
const { createHandlers } = require('./controller')

async function bootstrap(pearStorage) {
  const autoPassManager = new AutoPassManager(pearStorage)
  const personalAutopass = await autoPassManager.open('personal')
  const groupRegistry = new GroupRegistry(personalAutopass)
  const groups = await groupRegistry.list()
  console.log({ groups })
  try {
    const ownerId = b4a.toString(personalAutopass.writerKey, 'hex')

    const eventRepository = new EventRepository(personalAutopass)
    const giftRepository = new GiftRepository(personalAutopass)

    const eventService = new EventService(eventRepository, ownerId)
    const giftService = new GiftService(giftRepository, eventRepository, ownerId)

    const handlers = createHandlers({
      events: eventService,
      gifts: giftService
    })

    return {
      handlers,
      async close() {
        autoPassManager.close()
      }
    }
  } catch (error) {
    await Promise.allSettled([autoPassInstance.close(), wishPeerStore.close()])
    throw error
  }
}

module.exports = { bootstrap }

const b4a = require('b4a')
const path = require('bare-path')
const Autopass = require('autopass')
const Corestore = require('corestore')

const { EventRepository } = require('./infra/event-repository')
const { EventService } = require('./application/event')
const { createHandlers } = require('./controller')

async function bootstrap(pearStorage) {
  const wishPeerStore = new Corestore(path.join(pearStorage, 'wishpeer'))
  const autoPassInstance = new Autopass(wishPeerStore)

  try {
    await autoPassInstance.ready()
    const ownerId = b4a.toString(autoPassInstance.writerKey, 'hex')

    const repository = new EventRepository(autoPassInstance)
    const eventService = new EventService(repository, ownerId)
    const handlers = createHandlers({
      events: eventService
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

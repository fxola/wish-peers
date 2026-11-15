const { AutoPassManager } = require('./infra/autopass-manager')
const { GroupRegistry } = require('./infra/group-registry')
const { EventRepository } = require('./infra/event-repository')
const { ClaimRepository } = require('./infra/claim-repository')
const { GiftRepository } = require('./infra/gift-repository')
const { EventService } = require('./application/event')
const { GiftService } = require('./application/gift')
const { InviteService } = require('./application/invite')
const { createHandlers } = require('./controller')

async function bootstrap(pearStorage) {
  const autoPassManager = new AutoPassManager(pearStorage)

  try {
    const personalAutopass = await autoPassManager.open('personal')
    const groupRegistry = new GroupRegistry(personalAutopass)
    const groups = await groupRegistry.list()

    for (const group of groups) {
      await autoPassManager.open(group.id)
    }

    const eventRepository = new EventRepository(autoPassManager, groupRegistry)
    const giftRepository = new GiftRepository(autoPassManager)
    const claimRepository = new ClaimRepository(autoPassManager)

    const eventService = new EventService(eventRepository)
    const giftService = new GiftService(giftRepository, eventRepository, claimRepository)
    const inviteService = new InviteService(eventRepository, autoPassManager, groupRegistry)

    const handlers = createHandlers({
      events: eventService,
      gifts: giftService,
      invites: inviteService
    })

    return {
      handlers,
      async close() {
        await autoPassManager.close()
      }
    }
  } catch (error) {
    await autoPassManager.close()
    throw error
  }
}

module.exports = { bootstrap }

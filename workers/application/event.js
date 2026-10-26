const { createEvent } = require('../domain/event')

class EventService {
  constructor(repository, ownerId) {
    this.repository = repository
    this.ownerId = ownerId
  }

  async create(payload) {
    try {
      const event = createEvent(payload, this.ownerId)
      const createdEvent = await this.repository.create(event)
      return createdEvent
    } catch (e) {
      console.log({ e })
      throw e
    }
  }

  async list() {
    const events = await this.repository.list()

    return events
      .map((e) => ({ ...e, isOwner: e.ownerId === this.ownerId }))
      .sort((a, b) => a.date.localeCompare(b.date))
  }
}

module.exports = { EventService }

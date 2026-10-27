const { createEvent } = require('../domain/event')

class EventService {
  constructor(repository) {
    this.repository = repository
  }

  async create(payload) {
    try {
      const { groupId, ownerId } = await this.repository.allocate()
      const event = createEvent(payload, ownerId)
      const createdEvent = await this.repository.create(event, groupId)
      return createdEvent
    } catch (e) {
      throw e
    }
  }

  async list() {
    const events = await this.repository.list()

    return events
      .map((e) => ({ ...e, isOwner: e.ownerId === this.repository.getWriterId(e.groupId) }))
      .sort((a, b) => a.date.localeCompare(b.date))
  }
}

module.exports = { EventService }

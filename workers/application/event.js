const { createEvent } = require('../domain/event')

class EventService {
  constructor(repository, ownerId) {
    this.repository = repository
    this.ownerId = ownerId
  }

  async create(payload) {
    try {
      const event = createEvent(payload, this.ownerId)
      return this.repository.create(event)
    } catch (e) {
      console.log({ e })
      throw e
    }
  }
}

module.exports = { EventService }

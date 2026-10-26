class EventRepository {
  constructor(autopass) {
    this.autopass = autopass
  }

  async create(event) {
    await this.autopass.add(`events:${event.id}`, JSON.stringify(event))
    return event
  }
}

module.exports = { EventRepository }

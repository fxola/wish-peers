class EventRepository {
  constructor(autopass) {
    this.autopass = autopass
  }

  #namespace = 'events'

  async create(event) {
    await this.autopass.add(`${this.#namespace}:${event.id}`, JSON.stringify(event))
    return event
  }

  async get(id) {
    const result = await this.autopass.get(`${this.#namespace}:${id}`)
    if (!result?.value) {
      return null
    }

    return JSON.parse(result.value)
  }

  async list() {
    const results = await this.autopass.list().toArray()

    return results
      .filter((r) => r.key.startsWith(this.#namespace) && r.value)
      .map((r) => JSON.parse(r.value))
  }
}

module.exports = { EventRepository }

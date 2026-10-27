class GiftRepository {
  constructor(autopassManager) {
    this.autopassManager = autopassManager
  }

  #namespace = 'gifts'

  async create(gift, groupId) {
    const autopass = await this.autopassManager.get(groupId)
    if (!autopass) {
      throw new Error(`Autopass group not open: ${groupId}`)
    }

    await autopass.add(`${this.#namespace}:${gift.eventId}:${gift.id}`, JSON.stringify(gift))
    return gift
  }

  async list(eventId, groupId) {
    const autopass = this.autopassManager.get(groupId)
    if (!autopass) {
      throw new Error(`Autopass group not open: ${groupId}`)
    }

    const entries = await autopass.list().toArray()
    return entries
      .filter((entry) => entry.key.startsWith(`${this.#namespace}:${eventId}:`) && entry.value)
      .map((entry) => JSON.parse(entry.value))
  }
}

module.exports = { GiftRepository }

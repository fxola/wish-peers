class GiftRepository {
  constructor(autopassManager) {
    this.autopassManager = autopassManager
  }

  #namespace = 'gifts'

  _getAutopass(groupId) {
    const autopass = this.autopassManager.get(groupId)
    if (!autopass) {
      throw new Error(`Autopass group not open: ${groupId}`)
    }
    return autopass
  }

  async create(gift, groupId) {
    const autopass = this._getAutopass(groupId)

    await autopass.add(`${this.#namespace}:${gift.eventId}:${gift.id}`, JSON.stringify(gift))
    return gift
  }

  async list(eventId, groupId) {
    const autopass = this._getAutopass(groupId)

    const entries = await autopass.list().toArray()
    return entries
      .filter((entry) => entry.key.startsWith(`${this.#namespace}:${eventId}:`) && entry.value)
      .map((entry) => JSON.parse(entry.value))
  }

  async get(giftId, eventId, groupId) {
    const autopass = this._getAutopass(groupId)

    const gift = await autopass.get(`${this.#namespace}:${eventId}:${giftId}`)
    return gift ? JSON.parse(gift.value) : null
  }
}

module.exports = { GiftRepository }

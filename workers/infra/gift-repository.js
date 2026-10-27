class GiftRepository {
  constructor(autopassManager) {
    this.autopassManager = autopassManager
  }

  #namespace = 'gifts'

  async create(gift, groupId) {
    const autopass = this.autopassManager.get(groupId)
    if (!autopass) {
      throw new Error(`Autopass group not open: ${groupId}`)
    }

    await this.autopass.add(`${this.#namespace}:${gift.eventId}:${gift.id}`, JSON.stringify(gift))
    return gift
  }
}

module.exports = { GiftRepository }

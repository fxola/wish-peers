class GiftRepository {
  constructor(autopass) {
    this.autopass = autopass
  }

  #namespace = 'gifts'

  async create(gift) {
    await this.autopass.add(`${this.#namespace}:${gift.eventId}:${gift.id}`, JSON.stringify(gift))
    return gift
  }
}

module.exports = { GiftRepository }

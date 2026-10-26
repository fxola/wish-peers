const { createGift } = require('../domain/gift')

class GiftService {
  constructor(giftRepository, eventRepository, ownerId) {
    this.giftRepository = giftRepository
    this.eventRepository = eventRepository
    this.ownerId = ownerId
  }

  async create(payload) {
    const gift = createGift(payload)
    const event = await this.eventRepository.get(gift.eventId)

    if (!event) {
      throw new Error('Event not found')
    }

    if (event.ownerId !== this.ownerId) {
      throw new Error('Only the event owner can add gifts')
    }

    return this.giftRepository.create(gift)
  }
}

module.exports = { GiftService }

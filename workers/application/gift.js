const { createGift } = require('../domain/gift')

class GiftService {
  constructor(giftRepository, eventRepository) {
    this.giftRepository = giftRepository
    this.eventRepository = eventRepository
  }

  async create(payload) {
    const gift = createGift(payload)
    const event = await this.eventRepository.get(gift.eventId)

    if (!event) {
      throw new Error('Event not found')
    }

    const actorId = this.eventRepository.getWriterId(event.groupId)
    if (event.ownerId !== actorId) {
      throw new Error('Only the event owner can add gifts')
    }

    return this.giftRepository.create(gift, event.groupId)
  }
}

module.exports = { GiftService }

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

  async list({ eventId }) {
    const event = await this.eventRepository.get(eventId)

    if (!event) {
      throw new Error('Event not found')
    }

    const result = await this.giftRepository.list(event.id, event.groupId)
    return result
  }
}

module.exports = { GiftService }

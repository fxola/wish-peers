const { createGift } = require('../domain/gift')
const { createClaim } = require('../domain/claim')

class GiftService {
  constructor(giftRepository, eventRepository, claimRepository) {
    this.giftRepository = giftRepository
    this.eventRepository = eventRepository
    this.claimRepository = claimRepository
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

  async claim({ eventId, giftId }) {
    if (!eventId) {
      throw new Error('Event id is required')
    }

    if (!giftId) {
      throw new Error('gift id is required')
    }

    const event = await this.eventRepository.get(eventId)
    if (!event) {
      throw new Error('Event not found')
    }

    const gift = this.giftRepository.get(giftId, eventId, event.groupId)
    if (!gift) {
      throw new Error('Gift not found')
    }

    const claims = await this.claimRepository.list(eventId, event.groupId)

    if (claims.some((claim) => claim.giftId === giftId)) {
      throw new Error('Gift has already been claimed')
    }

    const claimedBy = await this.eventRepository.getWriterId(event.groupId)

    const claim = createClaim({ eventId, giftId, claimedBy })
    return await this.claimRepository.create(claim, event.groupId)
  }

  async listClaims({ eventId }) {
    if (!eventId) {
      throw new Error('Event ID is required')
    }

    const event = await this.eventRepository.get(eventId)

    if (!event) {
      throw new Error('Event not found')
    }

    const claims = await this.claimRepository.list(eventId, event.groupId)

    const currentWriterId = this.eventRepository.getWriterId(event.groupId)

    return {
      claims,
      currentWriterId
    }
  }
}

module.exports = { GiftService }

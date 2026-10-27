class InviteService {
  constructor(eventRepository, autopassManager, actorId) {
    this.events = eventRepository
    this.autopassManager = autopassManager
    this.actorId = actorId
  }

  async create({ eventId, groupId = 'personal' } = {}) {
    if (groupId !== 'personal') {
      throw new Error('Unsupported group')
    }

    if (typeof eventId !== 'string' || !eventId) {
      throw new Error('Event ID is required')
    }

    const event = await this.events.get(eventId)

    if (!event) {
      throw new Error('Event not found')
    }

    if (event.ownerId !== this.actorId) {
      throw new Error('Only the event owner can create invitations')
    }

    const invite = await this.autopassManager.createInvite(groupId)

    return { eventId, invite }
  }
}

module.exports = { InviteService }

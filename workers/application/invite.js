const crypto = require('hypercore-crypto')
const b4a = require('b4a')

class InviteService {
  constructor(eventRepository, autopassManager, groupRegistry, actorId) {
    this.events = eventRepository
    this.autopassManager = autopassManager
    this.groupRegistry = groupRegistry
    this.actorId = actorId
    this.accepting = new Map()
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

  async accept({ invite } = {}) {
    if (typeof invite !== 'string' || !invite) {
      throw new Error('Invitation code is required')
    }

    const code = invite.trim()

    const existingOperation = this.accepting.get(code)
    if (existingOperation) {
      return existingOperation
    }

    const operation = this._acceptInvitation(code)
    this.accepting.set(code, operation)

    try {
      return await operation
    } finally {
      this.accepting.delete(code)
    }
  }

  async _acceptInvitation(invite) {
    const groupId = b4a.toString(crypto.randomBytes(16), 'hex')
    await this.autopassManager.pair(groupId, invite)
    await this.groupRegistry.add({ id: groupId })
    return { groupId }
  }
}

module.exports = { InviteService }

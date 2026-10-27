const b4a = require('b4a')
const crypto = require('hypercore-crypto')

class EventRepository {
  constructor(autopassManager, groupRegistry) {
    this.autopassManager = autopassManager
    this.groupRegistry = groupRegistry
  }

  #namespace = 'events'

  async create(event, groupId) {
    const autopass = this._getAutopass(groupId)
    await autopass.add(`${this.#namespace}:${event.id}`, JSON.stringify(event))

    await this.groupRegistry.add({
      id: groupId,
      eventId: event.id,
      role: 'owner'
    })

    return { ...event, groupId }
  }

  async get(eventId) {
    const events = await this.list()
    return events.find((event) => event.id === eventId) ?? null
  }

  _getAutopass(groupId) {
    const autopass = this.autopassManager.get(groupId)
    if (!autopass) {
      throw new Error(`Autopass group not open: ${groupId}`)
    }

    return autopass
  }

  async allocate() {
    const groupId = b4a.toString(crypto.randomBytes(16), 'hex')
    const autopass = await this.autopassManager.create(groupId)

    return {
      groupId,
      ownerId: b4a.toString(autopass.writerKey, 'hex')
    }
  }

  async listByGroup(groupId) {
    const autopass = this._getAutopass(groupId)
    const entries = await autopass.list().toArray()
    return entries
      .filter((entry) => entry.key.startsWith(this.#namespace) && entry.value)
      .map((entry) => ({
        ...JSON.parse(entry.value),
        groupId
      }))
  }

  async list() {
    const groups = await this.groupRegistry.list()
    const groupIds = [...groups.map((group) => group.id)]
    const results = await Promise.all(groupIds.map((groupId) => this.listByGroup(groupId)))
    return results.flat()
  }

  getWriterId(groupId) {
    const autopass = this._getAutopass(groupId)
    return b4a.toString(autopass.writerKey, 'hex')
  }
}

module.exports = { EventRepository }

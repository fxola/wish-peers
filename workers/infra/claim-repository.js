class ClaimRepository {
  constructor(autopassManager) {
    this.autopassManager = autopassManager
  }
  #namespace = 'claims'

  _getAutopass(groupId) {
    const autopass = this.autopassManager.get(groupId)
    if (!autopass) {
      throw new Error(`Autopass group not open: ${groupId}`)
    }
    return autopass
  }

  async create(claim, groupId) {
    const autopass = this._getAutopass(groupId)

    await autopass.add(`${this.#namespace}:${claim.eventId}:${claim.id}`, JSON.stringify(claim))
    return claim
  }

  async list(eventId, groupId) {
    const autopass = this._getAutopass(groupId)

    const entries = await autopass.list().toArray()
    const prefix = `${this.#namespace}:${eventId}:`

    return entries
      .filter((entry) => entry.key.startsWith(prefix) && entry.value)
      .map((entry) => JSON.parse(entry.value))
  }
}

module.exports = { ClaimRepository }

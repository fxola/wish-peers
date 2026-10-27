const path = require('bare-path')
const Corestore = require('corestore')
const Autopass = require('autopass')

class AutoPassManager {
  constructor(pearStorage) {
    this.pearStorage = pearStorage
    this.autopassInstances = new Map()
  }

  _getStoragePath(groupId) {
    if (groupId === 'personal') {
      return path.join(this.pearStorage, 'wishpeer')
    }
    return path.join(this.pearStorage, 'wishpeers', 'groups', groupId)
  }

  async open(groupId = 'personal') {
    const existing = this.get(groupId)
    if (existing) {
      return existing
    }

    const storagePath = this._getStoragePath(groupId)
    const corestore = new Corestore(storagePath)
    const autopass = new Autopass(corestore)

    try {
      await autopass.ready()
      this.autopassInstances.set(groupId, { corestore, autopass })
      return autopass
    } catch (e) {
      await Promise.allSettled([autopass.close(), corestore.close()])
      throw e
    }
  }

  async create(groupId) {
    if (this.autopassInstances.has(groupId)) {
      throw new Error('Group is already open')
    }

    const storage = this._getStoragePath(groupId)
    const corestore = new Corestore(storage)
    const autopass = new Autopass(corestore)

    try {
      await autopass.ready()

      this.autopassInstances.set(groupId, {
        corestore,
        autopass
      })

      return autopass
    } catch (error) {
      await Promise.allSettled([autopass.close(), corestore.close()])
      throw error
    }
  }

  get(groupId = 'personal') {
    return this.autopassInstances.get(groupId)?.autopass ?? null
  }

  async pair(groupId, invite) {
    if (typeof groupId !== 'string' || groupId === 'personal') {
      throw new Error('Invalid group ID')
    }

    if (this.autopassInstances.has(groupId)) {
      throw new Error('This group is already open')
    }

    const storagePath = this._getStoragePath(groupId)
    const corestore = new Corestore(storagePath)
    const pairing = Autopass.pair(corestore, invite)
    try {
      const autopass = await pairing.finished()
      await autopass.ready()

      this.autopassInstances.set(groupId, { corestore, autopass })

      return autopass
    } catch (e) {
      await pairing.close()
      await corestore.close()
      throw e
    }
  }

  async createInvite(groupId = 'personal') {
    const autopass = this.get(groupId)
    if (!autopass) {
      throw new Error('Autopass group not found')
    }
    return autopass.createInvite()
  }

  async close() {
    for (let key of this.autopassInstances.values()) {
      const { corestore, autopass } = key
      const results = await Promise.allSettled([autopass.close(), corestore.close()])

      for (const result of results) {
        if (result.status === 'rejected') {
          console.error('[AutoPassManager] Cleanup failed:', result.reason)
        }
      }
    }

    this.autopassInstances.clear()
  }
}

module.exports = { AutoPassManager }

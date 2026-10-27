const path = require('bare-path')
const Corestore = require('corestore')
const Autopass = require('autopass')

class AutoPassManager {
  constructor(pearStorage) {
    this.pearStorage = pearStorage
    this.autopassInstances = new Map()
  }

  getStoragePath(groupId) {
    if (groupId === 'personal') {
      return path.join(this.pearStorage, 'wishpeer')
    }
    return path.join(this.storage, 'wishpeers', 'groups', groupId)
  }

  async open(groupId = 'personal') {
    if (this.autopassInstances.has(groupId)) {
      return this.autopassInstances.get(groupId).autopass
    }

    const storagePath = this.getStoragePath(groupId)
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

  get(groupId = 'personal') {
    return this.autopassInstances.get(groupId)?.autopass ?? null
  }

  async close() {
    for (let key of this.autopassInstances.values()) {
      const { corestore, autopass } = key
      await autopass.close()
      await corestore.close()
    }

    this.autopassInstances.clear()
  }
}

module.exports = { AutoPassManager }

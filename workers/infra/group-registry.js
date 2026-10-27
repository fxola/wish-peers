class GroupRegistry {
  #namespace = 'local:groups:'

  constructor(personalAutopass) {
    this.autopass = personalAutopass
  }

  async list() {
    const entries = await this.autopass.list().toArray()

    const groups = entries
      .filter((entry) => entry.key.startsWith(this.#namespace) && entry.value)
      .map((entry) => JSON.parse(entry.value))

    return groups
  }

  async add(group) {
    const key = `${this.#namespace}${group.id}`
    await this.autopass.add(key, JSON.stringify(group))
    return group
  }
}

module.exports = { GroupRegistry }

const crypto = require('hypercore-crypto')
const b4a = require('b4a')

function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Invalid gift data')
  }

  const { eventId, name, description } = input

  if (typeof eventId !== 'string') {
    throw new Error('Invalid event id')
  }

  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    throw new Error('Gift name must be between 2 and 80 characters')
  }

  if (description !== undefined && typeof description !== 'string') {
    throw new Error('Invalid gift description')
  }

  const trimmedDescription = (description ?? '').trim()

  if (trimmedDescription.length > 300) {
    throw new Error('Gift description cannot exceed 300 characters')
  }

  return {
    eventId,
    name: name.trim(),
    description: trimmedDescription
  }
}

function createGift(input) {
  const result = validate(input)

  return {
    id: b4a.toString(crypto.randomBytes(16), 'hex'),
    eventId: result.eventId,
    name: result.name,
    description: result.description,
    createdAt: new Date().toISOString()
  }
}

module.exports = { createGift }

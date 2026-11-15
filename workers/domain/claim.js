const crypto = require('hypercore-crypto')
const b4a = require('b4a')

function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Invalid claim data')
  }

  const { eventId, giftId, claimedBy } = input

  if (typeof eventId !== 'string') {
    throw new Error('Invalid event id')
  }

  if (typeof giftId !== 'string') {
    throw new Error('Invalid giftId id')
  }

  if (typeof claimedBy !== 'string') {
    throw new Error('Invalid claimant id')
  }

  return {
    eventId,
    giftId,
    claimedBy
  }
}

function createClaim(input) {
  const result = validate(input)

  return {
    id: b4a.toString(crypto.randomBytes(16), 'hex'),
    eventId: result.eventId,
    giftId: result.giftId,
    claimedBy: result.claimedBy,
    createdAt: new Date().toISOString()
  }
}

module.exports = { createClaim }

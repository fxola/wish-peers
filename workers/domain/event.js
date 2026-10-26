const crypto = require('hypercore-crypto')
const { parseISO, isValid, isBefore, startOfDay } = require('date-fns')
const b4a = require('b4a')

function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Invalid event data')
  }

  const { name, date, description } = input
  if (typeof name !== 'string' || name.trim().length < 3 || name.trim().length > 80) {
    throw new Error('Event name must be between 3 and 80 characters')
  }

  const parsedDate = parseISO(date)
  if (!isValid(parsedDate)) {
    throw new Error('Choose a valid date')
  }

  if (isBefore(parsedDate, startOfDay(new Date()))) {
    throw new Error('Event date cannot be in the past')
  }

  if (typeof description !== 'string' || description.trim().length > 300) {
    throw new Error('Description cannot exceed 300 characters')
  }

  return {
    name: name.trim(),
    date,
    description: description.trim()
  }
}

function createEvent(input, ownerId) {
  const result = validate(input)

  return {
    id: b4a.toString(crypto.randomBytes(16), 'hex'),
    name: result.name,
    date: result.date,
    description: result.description,
    ownerId,
    isOwner: true,
    createdAt: new Date().toISOString()
  }
}

module.exports = { createEvent }

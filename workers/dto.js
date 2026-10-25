const parseWishpeersRequest = (raw) => {
  let message

  try {
    message = JSON.parse(raw)
  } catch {
    return null
  }

  if (
    message?.type !== 'request' ||
    typeof message.id !== 'string' ||
    typeof message.operation !== 'string' ||
    !message.operation.startsWith('wishpeers:')
  ) {
    return null
  }

  return message
}

module.exports = { parseWishpeersRequest }

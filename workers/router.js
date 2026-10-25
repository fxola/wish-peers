const { handlers } = require('./controller')

const handleWishpeersMessage = async (message, send) => {
  const { id, operation, payload } = message

  try {
    const handler = handlers[operation]

    if (!handler) {
      throw new Error(`Unknown operation: ${operation}`)
    }

    const data = await handler(payload)

    send({
      id,
      type: 'response',
      operation,
      success: true,
      data
    })
  } catch (error) {
    send({
      id,
      type: 'response',
      operation,
      success: false,
      error: {
        code: 'REQUEST_FAILED',
        message: error.message
      }
    })
  }
}

module.exports = { handleWishpeersMessage }

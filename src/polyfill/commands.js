import { supportsCommand } from '../supports.js'

if (!supportsCommand) {
  const { apply } = await import('invokers-polyfill/fn')

  apply()
}

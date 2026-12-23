/**
 * @type {boolean}
 */
export const supportsCommand = 'command' in HTMLButtonElement.prototype
  && 'source' in ((globalThis.CommandEvent || {}).prototype || {})

/**
 * @type {boolean}
 */
export const supportsInterest = Object.prototype.hasOwnProperty.call(HTMLButtonElement.prototype,
  'interestForElement',
)

export { supportsIs } from './supports-is.js'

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

/**
 * @param {string} [name='is-supports']
 * @returns {boolean}
 */
export const supportsIs = (name = 'is-supports') =>
  document.createElement('br', { is: name }).outerHTML.includes(' is=')

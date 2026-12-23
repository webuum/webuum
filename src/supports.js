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
export const supportsIs = (name = 'is-supports') => {
  let Element = customElements.get(name)

  // A probe registered before the polyfill still extends the native constructor.
  if (Element && Object.getPrototypeOf(Element) !== HTMLBRElement) {
    return supportsIs(`${name}-probe`)
  }

  if (!Element) {
    Element = class extends HTMLBRElement {}
    customElements.define(name, Element, { extends: 'br' })
  }

  return document.createElement('br', { is: name }) instanceof Element
}

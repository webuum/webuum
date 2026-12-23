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

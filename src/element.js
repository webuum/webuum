import { defineElement } from './definitions.js'

// Resolve HTMLElement when the entry point is ready, after any asynchronous polyfill.
export const createWebuumElement = () => class WebuumElement extends HTMLElement {
  constructor() {
    super()

    defineElement(this)
  }

  disconnectedCallback() {
    this.$controller?.abort()
  }
}

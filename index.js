import './src/polyfill/builtins.js'
import { defineElement } from './src/core.js'

export * from './src/core.js'

// The core module can evaluate before the polyfill replaces HTMLElement.
export class WebuumElement extends HTMLElement {
  constructor() {
    super()

    defineElement(this)
  }

  disconnectedCallback() {
    this.$controller?.abort()
  }
}

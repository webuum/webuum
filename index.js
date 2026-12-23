import './src/polyfill/builtins.js'
import { createWebuumElement } from './src/element.js'

export * from './src/definitions.js'
export const WebuumElement = createWebuumElement()

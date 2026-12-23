import { supportsIs } from '../supports-is.js'

if (!supportsIs()) {
  await import('@webreflection/custom-elements-builtin')
}

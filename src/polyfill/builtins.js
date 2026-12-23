import { supportsIs } from '../supports.js'

if (!supportsIs()) {
  await import('@webreflection/custom-elements-builtin')
}

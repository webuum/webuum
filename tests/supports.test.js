import { describe, expect, test, vi } from 'vitest'
import { supportsCommand, supportsInterest, supportsIs } from '../src/supports.js'

describe('supports', () => {
  test('exports support flags as booleans', () => {
    expect(typeof supportsCommand).toBe('boolean')
    expect(typeof supportsInterest).toBe('boolean')
  })

  test('supportsIs can run repeatedly without registering a custom element', () => {
    const define = vi.spyOn(customElements, 'define')

    expect(supportsIs()).toBe(true)
    expect(supportsIs()).toBe(true)
    expect(supportsIs('custom-probe')).toBe(true)
    expect(define).not.toHaveBeenCalled()
  })

  test('supportsIs returns false when the browser ignores the is option', () => {
    const plain = document.createElement('br')
    const create = vi.spyOn(document, 'createElement').mockReturnValueOnce(plain)

    expect(supportsIs('custom-probe')).toBe(false)
    expect(create).toHaveBeenCalledWith('br', { is: 'custom-probe' })
    expect(supportsIs('custom-probe')).toBe(true)
  })
})

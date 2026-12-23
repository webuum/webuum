import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.doUnmock('../src/supports.js')
  vi.doUnmock('@webreflection/custom-elements-builtin')
  vi.doUnmock('invokers-polyfill/fn')
  vi.resetModules()
})

test('core works without checking built-in support', async () => {
  const supportsIs = vi.fn()
  vi.doMock('../src/supports.js', () => ({ supportsIs }))
  const { WebuumElement } = await import('webuum/core')

  expect(supportsIs).not.toHaveBeenCalled()
  expect(Object.getPrototypeOf(WebuumElement)).toBe(HTMLElement)

  class Demo extends WebuumElement {}
  customElements.define('core-demo', Demo)
  const element = new Demo()
  document.body.append(element)
  const signal = element.$signal
  expect(signal).toBeInstanceOf(AbortSignal)
  element.remove()
  expect(signal.aborted).toBe(true)
})

test('native support skips the built-in polyfill without registering a probe', async () => {
  const load = vi.fn(() => ({}))
  vi.doMock('@webreflection/custom-elements-builtin', load)

  const { WebuumElement } = await import('webuum')
  const { supportsIs } = await import('webuum/supports')

  expect(customElements.get('is-supports')).toBeUndefined()
  expect(supportsIs()).toBe(true)
  expect(load).not.toHaveBeenCalled()
  expect(Object.getPrototypeOf(WebuumElement)).toBe(HTMLElement)
})

test('the default entry waits for the patched constructor and shares the built-in check', async () => {
  const supportsIs = vi.fn(() => false)
  const apply = vi.fn()
  class PatchedElement extends HTMLElement {}

  vi.doMock('../src/supports.js', () => ({ supportsIs, supportsCommand: false }))
  vi.doMock('@webreflection/custom-elements-builtin', async () => {
    await Promise.resolve()
    vi.stubGlobal('HTMLElement', PatchedElement)
    return {}
  })
  vi.doMock('invokers-polyfill/fn', () => ({ apply }))

  const core = await import('webuum/core')
  const entry = await import('webuum')

  expect(Object.keys(entry).sort()).toEqual(Object.keys(core).sort())
  expect(Object.getPrototypeOf(entry.WebuumElement)).toBe(PatchedElement)
  expect(Object.getPrototypeOf(core.WebuumElement)).not.toBe(PatchedElement)
  expect(apply).not.toHaveBeenCalled()

  await import('webuum/polyfill/builtins')
  await import('webuum/polyfill')
  await import('webuum/polyfill/commands')
  expect(supportsIs).toHaveBeenCalledTimes(1)
  expect(apply).toHaveBeenCalledTimes(1)
})

test('commands alone skip the built-in check and native command support skips the fallback', async () => {
  const supportsIs = vi.fn()
  const load = vi.fn(() => ({}))
  vi.doMock('../src/supports.js', () => ({ supportsIs, supportsCommand: true }))
  vi.doMock('invokers-polyfill/fn', load)

  await import('webuum/polyfill/commands')

  expect(supportsIs).not.toHaveBeenCalled()
  expect(load).not.toHaveBeenCalled()
})

test('lazy elements imported through webuum/elements also wait for built-ins', async () => {
  class PatchedForm extends HTMLFormElement {}
  vi.doMock('../src/supports.js', () => ({ supportsIs: () => false }))
  vi.doMock('@webreflection/custom-elements-builtin', async () => {
    await Promise.resolve()
    vi.stubGlobal('HTMLFormElement', PatchedForm)
    return {}
  })

  const { WebuumLazyElement } = await import('webuum/elements')
  const Form = WebuumLazyElement(HTMLFormElement)
  expect(Object.getPrototypeOf(Form)).toBe(PatchedForm)
})

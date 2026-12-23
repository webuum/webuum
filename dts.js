import { readFileSync, writeFileSync } from 'node:fs'
import { createBundle } from 'dts-buddy'

const output = 'types/index.d.ts'

await createBundle({
  project: 'tsconfig.json',
  output,
  modules: {
    'webuum': 'src/definitions.js',
    'webuum/elements': 'src/elements/index.js',
    'webuum/observers': 'src/observers/index.js',
    'webuum/supports': 'src/supports.js',
    'webuum/utils': 'src/utils.js',
  },
})

// Both entry points construct the same public class shape at runtime.
// `$controller`/`$signal` are installed at runtime by `defineSignal`, so they are
// declared here as a type-only augmentation — keeping them out of the bundle.
// Appended after the last module to leave existing source-map offsets intact.
const augmentation = `declare module 'webuum/core' {
\texport * from 'webuum';
}

declare module 'webuum/polyfill' {}
declare module 'webuum/polyfill/builtins' {}
declare module 'webuum/polyfill/commands' {}

declare module 'webuum' {
\texport class WebuumElement extends HTMLElement {
\t\tdisconnectedCallback(): void;
\t\t/** Lifecycle-bound \`AbortController\`, aborted on disconnect. */
\t\t$controller: AbortController | undefined;
\t\t/** Lifecycle-bound \`AbortSignal\` for \`addEventListener\`, recreated after abort. */
\t\t$signal: AbortSignal;
\t\t/** Called when a matching part is added to the host. */
\t\tpartConnectedCallback?(name: string, element: Element): void;
\t\t/** Called when a matching part is removed from the host. */
\t\tpartDisconnectedCallback?(name: string, element: Element): void;
\t}
}

declare module 'webuum' {
\texport interface WebuumElement {
\t\t/** Called by \`defineIntersectionObserver\` on each observed change. */
\t\tintersectCallback?(entry: IntersectionObserverEntry): void;
\t\t/** When truthy, \`WebuumLazyElement\` defers \`lazyCallback\` until the element intersects the viewport. Reset to \`false\` after it runs. */
\t\t$lazy?: boolean;
\t\t/** Called by \`WebuumLazyElement\` to run deferred initialization. */
\t\tlazyCallback?(): void;
\t}
}

`

const dts = readFileSync(output, 'utf8')
writeFileSync(output, dts.replace('//# sourceMappingURL', `${augmentation}//# sourceMappingURL`))

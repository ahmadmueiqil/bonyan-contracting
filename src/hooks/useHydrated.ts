import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * `false` during prerender and during hydration, `true` afterwards. Use it for values that
 * must be identical in the prerendered HTML and the first client render (REQUIREMENTS §4).
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}

interface ImportMetaEnv {
  /** Absolute site URL without trailing slash, e.g. https://example.pages.dev */
  readonly VITE_SITE_URL?: string
  /** "true" enables indexing; anything else means noindex (default). */
  readonly VITE_ALLOW_INDEXING?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

import type { Provider } from './types'

const ENTRY_PATH = /^\/[^/]+\/[^/]+\/(blob|tree)\/(.+)$/
const DOWNLOAD_PATH = /^\/[^/]+\/[^/]+\/(?:releases\/download|archive)\/(.+)$/

export const github: Provider = {
  name: 'github',
  hosts: [/^github\.com$/],
  icons: `svg:is(
    .octicon-file,
    .octicon-file-directory-fill,
    .octicon-file-directory-open-fill,
    .octicon-file-submodule,
    .octicon-file-symlink-file,
    .octicon-file-zip,
    .octicon-package
  )`,
  parseLink: ({ pathname }) => {
    const entry = pathname.match(ENTRY_PATH)
    if (entry?.[2])
      return { path: entry[2], isDirectory: entry[1] === 'tree' }

    const download = pathname.match(DOWNLOAD_PATH)
    if (download?.[1])
      return { path: download[1], isDirectory: false }
  },
  readEntry: (icon) => {
    // File tree items have no link: their id is `<path>-item`.
    const item = icon.closest('[role="treeitem"]')
    if (!item?.id.endsWith('-item'))
      return
    return {
      path: item.id.slice(0, -'-item'.length),
      isDirectory: item.hasAttribute('aria-expanded'),
      isExpanded: item.getAttribute('aria-expanded') === 'true'
    }
  },
  isLightTheme: () => {
    const mode = document.documentElement.getAttribute('data-color-mode')
    if (mode === 'auto') {
      return window.matchMedia('(prefers-color-scheme: light)').matches
    }
    return mode
      ? mode === 'light'
      : undefined
  }
}

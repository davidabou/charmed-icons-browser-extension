import type { Provider } from './types'

// `/src/` serves both files and folders: the icon tells them apart.
const ENTRY_PATH = /^\/[^/]+\/[^/]+\/src\/(?:branch|tag|commit)\/(.+)$/
const DOWNLOAD_PATH = /^\/[^/]+\/[^/]+\/(?:releases\/download|archive)\/(.+)$/

/** Reads the `data-theme` attribute, e.g. `gitea-dark` or `forgejo-auto`. */
function isLightTheme(): boolean | undefined {
  const theme = document.documentElement.getAttribute('data-theme') ?? ''
  if (theme.includes('dark'))
    return false
  if (theme.includes('light'))
    return true
  if (theme.includes('auto')) {
    return window.matchMedia('(prefers-color-scheme: light)').matches
  }
  return undefined
}

export const gitea: Provider = {
  name: 'gitea',
  hosts: [/^gitea\.com$/],
  icons: `#repo-files-table svg:is(
      .octicon-file,
      .octicon-file-directory-fill,
      .octicon-file-submodule,
      .octicon-file-symlink-file
    ),
    svg:is(.octicon-file-zip, .octicon-package)`,
  parseLink: ({ pathname }) => {
    const entry = pathname.match(ENTRY_PATH)
    if (entry?.[1])
      return { path: entry[1] }

    const download = pathname.match(DOWNLOAD_PATH)
    if (download?.[1])
      return { path: download[1], isDirectory: false }
  },
  isDirectory: icon =>
    icon.classList.contains('octicon-file-directory-fill')
    || icon.classList.contains('octicon-file-submodule'),
  isLightTheme
}

export const forgejo: Provider = {
  ...gitea,
  name: 'forgejo',
  hosts: [/^codeberg\.org$/]
}

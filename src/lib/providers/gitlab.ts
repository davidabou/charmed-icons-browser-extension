import type { Provider } from './types'

const ENTRY_PATH = /\/-\/(blob|tree)\/(.+)$/
const DOWNLOAD_PATH = /\/-\/archive\/(.+)$/

export const gitlab: Provider = {
  name: 'gitlab',
  hosts: [/^gitlab\.com$/],
  icons: `:is(a[href*="/-/blob/"], a[href*="/-/tree/"], a[href*="/-/archive/"])
    svg:not(.gl-button-icon, [data-testid*="chevron"])`,
  parseLink: ({ pathname }) => {
    const entry = pathname.match(ENTRY_PATH)
    if (entry?.[2])
      return { path: entry[2], isDirectory: entry[1] === 'tree' }

    const download = pathname.match(DOWNLOAD_PATH)
    if (download?.[1])
      return { path: download[1], isDirectory: false }
  },
  isExpanded: icon =>
    icon.getAttribute('data-testid') === 'folder-open-icon'
    || icon.closest('[aria-expanded]')?.getAttribute('aria-expanded') === 'true',
  isLightTheme: () =>
    !(
      document.documentElement.classList.contains('gl-dark')
      || document.body?.classList.contains('gl-dark')
    )
}

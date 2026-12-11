import type { Entry, Provider } from './providers'
import type { IconTarget } from './resolve-icon'

/** How far up from an icon to look for the link of its entry. */
const MAX_LINK_DEPTH = 4

/**
 * Describes the file or folder a native icon stands for, from the link of
 * its entry. Icons with no entry link nearby (menus, sprites…) are skipped.
 */
export function readEntry(provider: Provider, icon: Element): IconTarget | undefined {
  const entry = provider.readEntry?.(icon) ?? readLinkedEntry(provider, icon)
  if (!entry)
    return
  return { ...entry, name: entry.path.replace(/\/+$/, '').split('/').pop() ?? '' }
}

function readLinkedEntry(provider: Provider, icon: Element): Entry | undefined {
  let scope: Element | null = icon
  for (let depth = 0; scope && depth <= MAX_LINK_DEPTH; depth++) {
    const links = scope.matches('a[href]')
      ? [scope]
      : Array.from(scope.querySelectorAll('a[href]'))
    const entries = links.flatMap((link) => {
      const target = provider.parseLink(new URL(link.getAttribute('href')!, location.href))
      if (!target)
        return []
      return [
        { link, target }
      ]
    })

    const hrefs = new Set(entries.map(({ link }) => link.getAttribute('href')))
    // Several entries around the icon: it belongs to none of them in particular.
    if (hrefs.size > 1)
      return

    const [found] = entries
    if (found) {
      // "Parent directory" links point to the parent folder itself.
      if (found.link.textContent?.trim() === '..')
        return { path: '..', isDirectory: true }

      return {
        path: safeDecode(found.target.path),
        isDirectory: found.target.isDirectory ?? provider.isDirectory?.(icon) ?? false,
        isExpanded: provider.isExpanded?.(icon)
      }
    }
    scope = scope.parentElement
  }
}

function safeDecode(path: string): string {
  try {
    return decodeURIComponent(path)
  }
  catch {
    return path
  }
}

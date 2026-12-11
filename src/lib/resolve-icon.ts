import type { OutlineFolders } from './settings'
import iconMap from '@/generated/icon-map.json'

const { fileNames, fileExtensions, folderNames } = iconMap as {
  fileNames: Record<string, string>
  fileExtensions: Record<string, string>
  folderNames: Record<string, string>
}

export interface IconTarget {
  name: string
  isDirectory: boolean
  isExpanded?: boolean
  /** Full repository path when the provider knows it, e.g. `.github/workflows/ci.yml`. */
  path?: string
}

const WORKFLOW_PATH = /(?:^|\/)\.github\/workflows\/[^/]+\.ya?ml$/i

export function resolveIcon(
  target: IconTarget,
  outlineFolders: OutlineFolders
): string {
  const name = target.name.toLowerCase()

  if (target.isDirectory) {
    const outlined
      = outlineFolders === 'always'
        || (outlineFolders === 'when-expanded' && Boolean(target.isExpanded))
    const icon = folderNames[name] ?? '_folder'
    return outlined
      ? `${icon}_open`
      : icon
  }

  if (target.path && WORKFLOW_PATH.test(target.path))
    return 'workflow'

  const byName = fileNames[name]
  if (byName)
    return byName

  for (let dot = name.indexOf('.'); dot !== -1; dot = name.indexOf('.', dot + 1)) {
    const icon = fileExtensions[name.slice(dot + 1)]
    if (icon)
      return icon
  }

  return '_file'
}

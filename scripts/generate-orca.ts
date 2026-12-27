/**
 * Builds the icon themes of the Orca plugin in `orca/` from the output of
 * `generate-icons.ts`. Orca installs plugins straight from Git, so unlike the
 * extension's assets these files are committed.
 */
import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import process from 'node:process'
import iconMap from '../src/generated/icon-map.json'
import * as selected from './orca-associations'

const MAPPING_LIMIT = 512

const root = join(import.meta.dirname, '..')
const charmedDir = join(root, 'public', 'charmed')
const upstream = join(root, 'vendor', 'charmed-icons')
const pluginDir = join(root, 'orca')

const variants = ['base', 'light', 'soft', 'warm']
const errors: string[] = []

/** Pairs each selected name with its upstream icon. */
function pick(kind: keyof typeof selected): [name: string, icon: string][] {
  const icons: Record<string, string> = iconMap[kind]
  const names = selected[kind]
  return names.flatMap((name, index) => {
    if (names.indexOf(name) !== index)
      errors.push(`${kind}: "${name}" is listed twice`)
    if (!icons[name])
      errors.push(`${kind}: "${name}" is not in Charmed Icons`)
    return icons[name]
      ? [
          [name, icons[name]]
        ]
      : []
  })
}

const folders = pick('folderNames')
const maps: Record<string, Record<string, string>> = {
  icons: { 'file': '_file', 'folder': '_folder', 'folder-open': '_folder_open' },
  fileNames: Object.fromEntries(pick('fileNames')),
  fileExtensions: Object.fromEntries(pick('fileExtensions')),
  folderNames: Object.fromEntries(folders),
  folderNamesExpanded: Object.fromEntries(
    folders.map(([name, icon]) => [name, `${icon}_open`])
  )
}

const mappings = Object.values(maps).flatMap(map => Object.values(map))
if (mappings.length > MAPPING_LIMIT)
  errors.push(`${mappings.length} mappings, Orca allows ${MAPPING_LIMIT} per theme`)

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}

const icons = [
  ...new Set(mappings)
].sort()

await rm(join(pluginDir, 'icons'), { recursive: true, force: true })
await rm(join(pluginDir, 'themes'), { recursive: true, force: true })
await mkdir(join(pluginDir, 'themes'), { recursive: true })

for (const variant of variants) {
  const iconDir = join(pluginDir, 'icons', variant)
  await mkdir(iconDir, { recursive: true })
  await Promise.all(
    icons.map(icon =>
      copyFile(join(charmedDir, variant, `${icon}.svg`), join(iconDir, `${icon}.svg`))
    )
  )

  const theme: Record<string, unknown> = { schemaVersion: 1 }
  for (const [map, entries] of Object.entries(maps)) {
    theme[map] = Object.fromEntries(
      Object.entries(entries).map(([name, icon]) => [name, `icons/${variant}/${icon}.svg`])
    )
  }
  await writeFile(
    join(pluginDir, 'themes', `${variant}.json`),
    `${JSON.stringify(theme, null, 2)}\n`,
    'utf8'
  )
}

await copyFile(join(upstream, 'LICENSE.md'), join(pluginDir, 'LICENSE.md'))

console.log(
  `✔ Orca plugin: ${icons.length} icons × ${variants.length} variants, `
  + `${mappings.length}/${MAPPING_LIMIT} mappings`
)

/**
 * Builds the icon assets and the association table from the upstream
 * Charmed Icons sources (git submodule in `vendor/charmed-icons`).
 *
 * Outputs (both git-ignored):
 * - `public/charmed/<variant>/<icon>.svg`: one folder per colour variant
 * - `src/generated/icon-map.json`: file name / extension / folder name → icon
 */
import { existsSync } from 'node:fs';
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { TinyColor } from '@ctrl/tinycolor';

const root = join(import.meta.dirname, '..');
const upstream = join(root, 'vendor', 'charmed-icons');

if (!existsSync(join(upstream, 'icons'))) {
  console.error(
    'vendor/charmed-icons is missing. Run `git submodule update --init` first.',
  );
  process.exit(1);
}

const { fileIcons } = await import(
  '../vendor/charmed-icons/src/defaults/file-icons.ts'
);
const { folderIcons } = await import(
  '../vendor/charmed-icons/src/defaults/folder-icons.ts'
);
const { basePalette, lightPalette, softPalette } = await import(
  '../vendor/charmed-icons/scripts/palettes.ts'
);

type Palette = Record<string, string>;

// Mirrors upstream `scripts/generate.ts`: each variant swaps base palette colours.
const warmPalette: Palette = Object.fromEntries(
  Object.entries(basePalette as Palette).map(([key, value]) => [
    key,
    new TinyColor(value).mix('#ff4400', 7).toHexString(),
  ]),
);

const variants: Record<string, Partial<Palette>> = {
  base: basePalette,
  light: lightPalette,
  soft: softPalette,
  warm: warmPalette,
};

// VS Code language ids have no meaning in a browser: map the few that are not
// already covered by an extension or file name to their usual extensions.
const languageExtensions: Record<string, string[]> = {
  ignore: ['gitignore', 'npmignore', 'eslintignore', 'prettierignore', 'vscodeignore'],
  editorconfig: ['editorconfig'],
  dockerfile: ['dockerfile'],
};

function recolor(svg: string, palette: Partial<Palette>): string {
  for (const [key, value] of Object.entries(basePalette as Palette)) {
    const replacement = palette[key];
    if (replacement && svg.includes(value)) {
      svg = svg.replaceAll(value, replacement);
    }
  }
  return svg;
}

const iconFiles = (await readdir(join(upstream, 'icons'))).filter((f) =>
  f.endsWith('.svg'),
);
const iconNames = new Set(iconFiles.map((f) => parse(f).name));

const publicDir = join(root, 'public', 'charmed');
await rm(publicDir, { recursive: true, force: true });

const sources = await Promise.all(
  iconFiles.map(
    async (file) =>
      [file, await readFile(join(upstream, 'icons', file), 'utf8')] as const,
  ),
);

for (const [variant, palette] of Object.entries(variants)) {
  const dir = join(publicDir, variant);
  await mkdir(dir, { recursive: true });
  await Promise.all(
    sources.map(([file, svg]) =>
      writeFile(join(dir, file), recolor(svg, palette), 'utf8'),
    ),
  );
}

// The MIT license of Charmed Icons must ship with its icons.
await copyFile(join(upstream, 'LICENSE.md'), join(publicDir, 'LICENSE.md'));

const fileNames: Record<string, string> = {};
const fileExtensions: Record<string, string> = {};
const folderNames: Record<string, string> = {};
const missing = new Set<string>();

const use = (icon: string) => {
  if (!iconNames.has(icon)) missing.add(icon);
  return icon;
};

const fileIconEntries = Object.entries(
  fileIcons as Record<string, { names?: string[]; extensions?: string[]; languages?: string[] }>,
);

for (const [icon, def] of fileIconEntries) {
  for (const name of def.names ?? []) fileNames[name.toLowerCase()] = use(icon);
  for (const ext of def.extensions ?? []) fileExtensions[ext.toLowerCase()] = use(icon);
}

for (const [icon, def] of fileIconEntries) {
  for (const language of def.languages ?? []) {
    for (const ext of languageExtensions[language] ?? []) {
      fileExtensions[ext] ??= use(icon);
    }
  }
}

for (const [key, names] of Object.entries(folderIcons as Record<string, string[]>)) {
  const icon = `folder_${key}`;
  use(icon);
  use(`${icon}_open`);
  for (const name of names) folderNames[name.toLowerCase()] = icon;
}

if (missing.size > 0) {
  console.warn(`⚠ Icons referenced but not found: ${[...missing].join(', ')}`);
}

const generatedDir = join(root, 'src', 'generated');
await mkdir(generatedDir, { recursive: true });
await writeFile(
  join(generatedDir, 'icon-map.json'),
  JSON.stringify({ fileNames, fileExtensions, folderNames }),
  'utf8',
);

console.log(
  `✔ ${iconNames.size} icons × ${Object.keys(variants).length} variants, ` +
    `${Object.keys(fileNames).length} file names, ` +
    `${Object.keys(fileExtensions).length} extensions, ` +
    `${Object.keys(folderNames).length} folder names`,
);

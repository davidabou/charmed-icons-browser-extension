/**
 * The associations kept in the Orca plugin. Orca allows 512 mappings per icon
 * theme and upstream has about 1,900, so only the most common names are listed.
 * A folder name counts twice: one icon when closed, one when expanded.
 *
 * Icons are not set here: `generate-orca.ts` takes them from upstream.
 */
const list = (names: string) => names.trim().split(/\s+/)

export const fileExtensions = list(`
  js cjs mjs js.map jsx ts cts mts d.ts d.mts tsx
  vue svelte astro html htm css less scss sass
  json jsonc json5 jsonl webmanifest
  yml yaml toml xml plist csv xlsx
  md markdown rst mdx txt docx pdf tex
  py rb erb php go tmpl rs ron zig nim nix gleam dart
  c h cc cpp hh hpp cs csproj sln slnx asm s
  java jar kt kts scala swift
  lua luau d.luau rbxl rbxlx rbxm rbxmx project.json model.json meta.json
  gd tscn
  sh bash zsh fish bat cmd ps1 mk
  tf tfvars hcl sql db sqlite sqlite3
  config.js config.cjs config.mjs config.ts config.json config.yaml config.yml config.toml
  ini conf cfg env editorconfig
  dockerfile dockerignore patch gitlab-ci.yml
  gitignore npmignore eslintignore prettierignore vscodeignore code-workspace vsix
  lock pem key pub asc crt cer
  test.ts test.tsx test.js test.jsx test.mjs
  spec.ts spec.tsx spec.js spec.jsx spec.luau
  e2e-spec.ts cy.ts ts.snap
  stories.ts stories.tsx stories.js story.tsx story.luau
  svg png jpg jpeg gif ico webp avif psd icns
  woff woff2 ttf otf
  mp3 wav ogg flac mp4 webm mov mkv
  zip gz tar tgz 7z
  exe dll so bin wasm wat
`)

export const fileNames = list(`
  package.json package-lock.json pnpm-lock.yaml pnpm-workspace.yaml yarn.lock bun.lock bun.lockb
  bunfig.toml .npmrc .nvmrc .node-version .yarnrc.yml deno.json deno.jsonc
  tsconfig.json tsconfig.app.json tsconfig.node.json tsconfig.base.json tsconfig.build.json
  tsconfig.lib.json tsconfig.spec.json tsconfig.test.json
  jsconfig.json
  readme readme.md changelog changelog.md contributing.md code_of_conduct.md security.md todo.md
  license license.md license.txt licence codeowners funding.yml
  .gitattributes .gitconfig .gitmodules .gitkeep
  .env.example .env.sample .env.template .env.local .env.development .env.production .env.test
  .prettierrc .prettierrc.json .prettierrc.js .prettierrc.mjs
  .eslintrc .eslintrc.js .eslintrc.cjs .eslintrc.json
  eslint.config.js eslint.config.mjs eslint.config.ts
  biome.json biome.jsonc .lintstagedrc .commitlintrc.json
  vite.config.js vite.config.mjs vite.config.ts vitest.config.ts vitest.config.mts
  next.config.js next.config.mjs next.config.ts nuxt.config.ts
  astro.config.mjs svelte.config.js vue.config.js drizzle.config.ts
  tailwind.config.js tailwind.config.ts postcss.config.js postcss.config.cjs postcss.config.mjs
  docker-compose.yml docker-compose.yaml docker-compose.dev.yml docker-compose.prod.yml
  docker-compose.override.yml compose.yml compose.yaml containerfile dockerfile dockerfile.dev
  makefile justfile
  cargo.toml cargo.lock rustfmt.toml rust-toolchain.toml clippy.toml go.mod go.sum
  pyproject.toml requirements.txt requirements-dev.txt .python-version uv.lock poetry.lock
  gemfile gemfile.lock composer.json composer.lock flake.lock gleam.toml
  wally.toml wally.lock pesde.toml rokit.toml aftman.toml selene.toml stylua.toml .luaurc
  pre-commit commit-msg pre-push
`)

export const folderNames = list(`
  src source sources app apps packages lib libs dist build out bin
  components component pages views layouts ui hooks composables context
  utils util helpers types interfaces constants config settings scripts
  api server backend client frontend services controllers middleware core routes router
  models schemas database db data public static web locales i18n
  assets images icons svg fonts styles css audio video animations
  test tests __tests__ e2e coverage mocks fixtures stories .storybook
  docs content posts templates
  .github .git .vscode .husky .next .nuxt .yarn .changesets node_modules
  modules plugins extensions vendor
  auth admin errors events functions cli commands workflows providers input
  temp tmp cache
  json luau roblox
`)

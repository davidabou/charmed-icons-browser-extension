<div align="center">

<img src=".github/assets/icon.png" alt="Charmed Icons logo" width="128" />

<h1>Charmed Icons for browsers</h1>

<p>💝 <a href="https://github.com/littensy/charmed-icons">Charmed Icons</a> in the file browsers of GitHub, GitLab, Gitea and Forgejo</p>

![Chrome](https://img.shields.io/badge/Chrome-MV3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Firefox](https://img.shields.io/badge/Firefox-MV2-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)
![MIT License](https://img.shields.io/badge/License-MIT-F269A4?style=for-the-badge)

![WXT](https://img.shields.io/badge/WXT-0.21-67D55E?style=flat-square)
![Vue](https://img.shields.io/badge/Vue-3-42B883?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-1.4-000000?style=flat-square&logo=bun&logoColor=white)

</div>

## 📷 Preview

<table align="center">
  <tr>
    <th>Before</th>
    <th>After</th>
  </tr>
  <tr>
    <td><img src=".github/assets/before.webp" alt="GitHub file list with its default icons" width="260" /></td>
    <td><img src=".github/assets/base.webp" alt="GitHub file list with Charmed Icons" width="260" /></td>
  </tr>
</table>

## 🎨 Variants

All four variants from the VS Code theme, recoloured with the upstream palettes.
**Auto** (the default) uses Light on light page themes and Base otherwise.

<table align="center">
  <tr>
    <th>🫐 Base</th>
    <th>🥥 Light</th>
    <th>🍇 Soft</th>
    <th>🍓 Warm</th>
  </tr>
  <tr>
    <td><img src=".github/assets/base.webp" alt="Base variant" width="190" /></td>
    <td><img src=".github/assets/light.webp" alt="Light variant" width="190" /></td>
    <td><img src=".github/assets/soft.webp" alt="Soft variant" width="190" /></td>
    <td><img src=".github/assets/warm.webp" alt="Warm variant" width="190" /></td>
  </tr>
</table>

## ✨ Features

- 🧭 **Same associations as in VS Code**: file names, extensions (longest match
  first, so `index.d.ts` beats `.ts`) and folder names, taken straight from the
  Charmed Icons sources.
- 📂 **Outlined folders** when expanded, always or never, like the
  `charmed-icons.outlineFolders` setting.
- 🌗 **Follows the page theme** in Auto mode, including GitHub's "sync with
  system" setting.
- ⚡ **Live settings**: changes apply to open tabs without a reload, and turning
  the extension off brings the original icons back.
- 🔗 **Reads URLs, not text**: each icon is matched to the link of its entry, so
  names are exact and other icons on the page are left alone.

## 🌐 Supported sites

| Site                           | File lists | File tree | Releases |
| ------------------------------ | :--------: | :-------: | :------: |
| [GitHub](https://github.com)   |     ✅     |    ✅     |    ✅    |
| [GitLab](https://gitlab.com)   |     ✅     |    ✅     |    ✅    |
| [Gitea](https://gitea.com)     |     ✅     |     —     |    ✅    |
| [Codeberg](https://codeberg.org) (Forgejo) | ✅ |  —     |    ✅    |

## 📦 Installation

<a href="https://chromewebstore.google.com/detail/charmed-icons/fbombchbcidamjmegbfepandepcklbcp"><img src=".github/assets/chrome-web-store.png" alt="Available in the Chrome Web Store" height="62" /></a>
<a href="https://addons.mozilla.org/firefox/addon/charmed-icons/"><img src=".github/assets/firefox-add-ons.svg" alt="Get the add-on for Firefox" height="62" /></a>

Install it from the [Chrome Web Store](https://chromewebstore.google.com/detail/charmed-icons/fbombchbcidamjmegbfepandepcklbcp)
in Chrome, Edge, Brave and other Chromium browsers, or from
[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/charmed-icons/).

### From source

```sh
git clone --recurse-submodules https://github.com/davidabou/charmed-icons-browser-extension.git
cd charmed-icons-browser-extension
bun install
bun run build            # Chrome, Edge, Brave… → .output/chrome-mv3
bun run build:firefox    # Firefox → .output/firefox-mv2
```

<details>
  <summary>🟦 Chrome, Edge, Brave</summary>

1. Open `chrome://extensions` (`edge://extensions`, `brave://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and pick `.output/chrome-mv3`.

</details>

<details>
  <summary>🦊 Firefox</summary>

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and pick `.output/firefox-mv2/manifest.json`.

Temporary add-ons are removed when Firefox closes; `bun run zip:firefox` makes a
package for signing on [addons.mozilla.org](https://addons.mozilla.org/developers/).

</details>

## 🐋 Orca

The same icons are available as a plugin for the [Orca](https://orca.dev) app: see
[`orca/`](orca/README.md).

## ⚙️ Settings

<table>
  <tr>
    <td><img src=".github/assets/popup.webp" alt="Settings popup" width="300" /></td>
    <td><img src=".github/assets/tree.webp" alt="GitHub file tree with outlined expanded folders" width="230" /></td>
  </tr>
</table>

Click the extension's icon in the toolbar. Settings are synced across your browsers.

| Setting          | Values                                         | Default         |
| ---------------- | ---------------------------------------------- | --------------- |
| Enabled          | on, off                                        | on              |
| Variant          | Auto, Base, Light, Soft, Warm                  | Auto            |
| Outlined folders | When expanded, Always, Never                   | When expanded   |

## 🛠️ Development

The icons come from [littensy/charmed-icons](https://github.com/littensy/charmed-icons),
a git submodule in `vendor/charmed-icons`. In a clone made without
`--recurse-submodules`, run `git submodule update --init` first.

```sh
bun install              # also generates the icons
bun run dev              # Chrome with hot reload (dev:firefox, dev:edge)
bun run lint             # ESLint (antfu config), lint:fix to fix
bun run compile          # type-check with vue-tsc
bun run zip              # store-ready zip (zip:firefox)
```

`bun run generate` reads the submodule and writes two git-ignored outputs:

- `public/charmed/<variant>/*.svg`: every icon, once per variant;
- `src/generated/icon-map.json`: the file name, extension and folder name table.

To update the icons, move the submodule forward
(`git -C vendor/charmed-icons pull origin main`) and run `bun run generate`.
Dependabot also checks Charmed Icons every week and opens a
`chore(icons): bump vendor/charmed-icons…` pull request when it has moved.

<details>
  <summary>🌐 <code>bun run dev</code> says "No Chrome installations found"</summary>

WXT only looks for browsers in their usual install paths. Point it to yours in a
local, git-ignored `web-ext.config.ts`
([docs](https://wxt.dev/guide/essentials/config/browser-startup)):

```ts
import { defineWebExtConfig } from 'wxt'

export default defineWebExtConfig({
  binaries: {
    chrome: '/path/to/your/browser'
  }
})
```

</details>

## 🚀 Release

Pushing a `v*` tag runs the Release workflow. It checks that the tag matches the
`version` in `package.json`, lints, type-checks, builds the zips, attaches them to
a GitHub release and submits them to the stores.

```sh
# set "version" in package.json to 0.2.0, then:
git commit -am "chore(release): v0.2.0"
git tag v0.2.0
git push origin main v0.2.0
```

Each store step is skipped until its repository secrets are set:

- Chrome Web Store (API v2): `CHROME_SERVICE_ACCOUNT_CLIENT_EMAIL` and
  `CHROME_SERVICE_ACCOUNT_PRIVATE_KEY`, the `client_email` and `private_key` of a
  [service account](https://developer.chrome.com/docs/webstore/service-accounts)
  JSON key, added to the developer dashboard's Account page;
- Firefox Add-ons: `FIREFOX_JWT_ISSUER` and `FIREFOX_JWT_SECRET`, from
  [Manage API Keys](https://addons.mozilla.org/developers/addon/api/key/).

The extension IDs are set in the workflow, and the Chrome publisher ID in the
`CHROME_PUBLISHER_ID` repository variable.

## 🔍 How it works

The extension never reads file names from the page text. For each native icon, it
finds the link of the entry next to it and reads its URL:

| Site           | File                       | Folder                     |
| -------------- | -------------------------- | -------------------------- |
| GitHub         | `/blob/<ref>/<path>`       | `/tree/<ref>/<path>`       |
| GitLab         | `/-/blob/<ref>/<path>`     | `/-/tree/<ref>/<path>`     |
| Gitea, Forgejo | `/src/branch/<ref>/<path>` | `/src/branch/<ref>/<path>` |

- Gitea and Forgejo use the same URL for both, so there the native icon tells
  files and folders apart.
- Release downloads work the same way: `Source code (zip)` gets the zip icon from
  its `v1.0.zip` URL.
- An icon with no entry link nearby, or with links to several entries, is left
  alone.
- Entries without a link get their own reader, such as GitHub's file tree
  (`<li role="treeitem" id="<path>-item" aria-expanded>`).

The new icon is drawn as the background of the site's own `<svg>`, so React
(GitHub) and Vue (GitLab) keep their DOM nodes.

<details>
  <summary>🗂️ Project layout</summary>

| Path                                | Role                                                   |
| ----------------------------------- | ------------------------------------------------------ |
| `src/entrypoints/content/`          | Content script: picks the provider, starts the replacer |
| `src/entrypoints/popup/`            | Settings popup (Vue)                                   |
| `src/composables/useStorageItem.ts` | Ref bound both ways to a WXT storage item              |
| `src/lib/icon-replacer.ts`          | Watches the page and swaps icons                       |
| `src/lib/read-entry.ts`             | Finds the file or folder behind a native icon          |
| `src/lib/resolve-icon.ts`           | Name → icon lookup, with VS Code's rules               |
| `src/lib/providers/`                | Per-site icons, link format and theme detection        |
| `src/lib/settings.ts`               | Settings stored with `wxt/utils/storage`               |
| `scripts/generate-icons.ts`         | Builds the icons and the table from the submodule      |

</details>

<details>
  <summary>➕ Adding a site</summary>

1. Add a `Provider` in `src/lib/providers/`: an `icons` selector and `parseLink`,
   plus `readEntry`, `isDirectory`, `isExpanded` or `isLightTheme` if the site
   needs them.
2. Register it in `src/lib/providers/index.ts`.
3. Add its host to `src/lib/providers/hosts.ts`.

</details>

## ❤️ Credits

- [Charmed Icons](https://github.com/littensy/charmed-icons) by
  [littensy](https://github.com/littensy): the icons, palettes and associations.
- [Material Icons for GitHub](https://github.com/material-extensions/material-icons-browser-extension):
  the extension that inspired this one.
- Built with [WXT](https://wxt.dev).

---

<p align="center">
  Charmed Icons for browsers is released under the <a href="LICENSE">MIT License</a>.
</p>

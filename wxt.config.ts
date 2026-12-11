import { resolve } from 'node:path';
import { defineConfig } from 'wxt';
import { HOST_MATCHES } from './src/lib/providers/hosts';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-vue', '@wxt-dev/auto-icons'],
  autoIcons: {
    baseIconPath: resolve('vendor/charmed-icons/assets/icon.png'),
  },
  manifest: {
    name: 'Charmed Icons',
    description:
      'Charmed Icons for the file browsers of GitHub, GitLab, Gitea and Forgejo.',
    homepage_url: 'https://github.com/davidabou/charmed-icons-browser-extension',
    permissions: ['storage'],
    web_accessible_resources: [
      {
        resources: ['charmed/*'],
        matches: HOST_MATCHES,
      },
    ],
  },
});

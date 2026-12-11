import { IconReplacer } from '@/lib/icon-replacer';
import { getProvider } from '@/lib/providers';
import { HOST_MATCHES } from '@/lib/providers/hosts';
import { getSettings, watchSettings } from '@/lib/settings';
import './style.css';

export default defineContentScript({
  matches: HOST_MATCHES,
  runAt: 'document_start',

  async main(ctx) {
    const provider = getProvider(location.hostname);
    if (!provider) return;

    const replacer = new IconReplacer(provider);
    replacer.update(await getSettings());

    const unwatch = watchSettings((settings) => replacer.update(settings));
    ctx.onInvalidated(() => {
      unwatch();
      replacer.stop();
    });
  },
});

import { storage } from '#imports';

export type Variant = 'base' | 'light' | 'soft' | 'warm';

export type VariantSetting = Variant | 'auto';

export type OutlineFolders = 'when-expanded' | 'always' | 'never';

export interface Settings {
  enabled: boolean;
  variant: VariantSetting;
  outlineFolders: OutlineFolders;
}

export const enabledItem = storage.defineItem<boolean>('sync:enabled', {
  fallback: true,
});

export const variantItem = storage.defineItem<VariantSetting>('sync:variant', {
  fallback: 'auto',
});

export const outlineFoldersItem = storage.defineItem<OutlineFolders>(
  'sync:outlineFolders',
  { fallback: 'when-expanded' },
);

export async function getSettings(): Promise<Settings> {
  const [enabled, variant, outlineFolders] = await Promise.all([
    enabledItem.getValue(),
    variantItem.getValue(),
    outlineFoldersItem.getValue(),
  ]);
  return { enabled, variant, outlineFolders };
}

export function watchSettings(onChange: (settings: Settings) => void) {
  const refresh = () => void getSettings().then(onChange);
  const unwatchers = [
    enabledItem.watch(refresh),
    variantItem.watch(refresh),
    outlineFoldersItem.watch(refresh),
  ];
  return () => unwatchers.forEach((unwatch) => unwatch());
}

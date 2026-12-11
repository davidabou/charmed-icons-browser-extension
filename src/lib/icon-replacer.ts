import { browser } from '#imports';
import type { Provider } from './providers';
import { readEntry } from './read-entry';
import { resolveIcon } from './resolve-icon';
import type { Settings, Variant } from './settings';

const ICON_ATTR = 'data-charmed-icon';

/** Attributes whose changes can move an entry, its state or the page theme. */
const OBSERVED_ATTRIBUTES = [
  'class',
  'href',
  'aria-expanded',
  'data-testid',
  'data-color-mode',
  'data-theme',
];

const originals = new WeakMap<Element, Node[]>();

function iconUrl(key: string): string {
  return browser.runtime.getURL(`/charmed/${key}.svg` as '/');
}

function isLightBackground(): boolean {
  if (!document.body) return false;
  const match = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g);
  if (!match || match.length < 3) return false;
  const [r = 0, g = 0, b = 0, alpha = 1] = match.map(Number);
  if (alpha === 0) return false;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.5;
}

/**
 * Swaps the page's native file and folder icons for Charmed Icons. The icon
 * stays the site's own element (only its children and background change), so
 * React and Vue keep their DOM nodes.
 *
 * Any DOM change schedules a rescan on the next frame, before paint: icons
 * whose entry did not change are skipped, so a rescan is cheap.
 */
export class IconReplacer {
  private observer?: MutationObserver;
  private colorScheme = window.matchMedia('(prefers-color-scheme: light)');
  private settings?: Settings;
  private frame = 0;

  constructor(private readonly provider: Provider) {}

  update(settings: Settings) {
    this.settings = settings;
    if (!settings.enabled) {
      this.stop();
      this.restoreAll();
      return;
    }
    this.start();
    this.scan();
  }

  stop() {
    this.observer?.disconnect();
    this.observer = undefined;
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.colorScheme.removeEventListener('change', this.scan);
  }

  private start() {
    if (this.observer) return;
    this.observer = new MutationObserver(this.scheduleScan);
    this.observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: OBSERVED_ATTRIBUTES,
    });
    this.colorScheme.addEventListener('change', this.scan);
  }

  private readonly scheduleScan = () => {
    this.frame ||= requestAnimationFrame(this.scan);
  };

  private readonly scan = () => {
    this.frame = 0;
    if (!this.settings) return;
    const variant = this.resolveVariant(this.settings);
    for (const icon of document.querySelectorAll<SVGElement>(this.provider.icons)) {
      this.replace(icon, variant, this.settings);
    }
  };

  private resolveVariant(settings: Settings): Variant {
    if (settings.variant !== 'auto') return settings.variant;
    const light = this.provider.isLightTheme?.() ?? isLightBackground();
    return light ? 'light' : 'base';
  }

  private replace(icon: SVGElement, variant: Variant, settings: Settings) {
    const entry = readEntry(this.provider, icon);
    if (!entry) return;

    const key = `${variant}/${resolveIcon(entry, settings.outlineFolders)}`;
    if (icon.getAttribute(ICON_ATTR) === key) return;

    if (!originals.has(icon)) originals.set(icon, [...icon.childNodes]);
    icon.replaceChildren();
    icon.setAttribute(ICON_ATTR, key);
    icon.style.backgroundImage = `url("${iconUrl(key)}")`;
  }

  private restoreAll() {
    for (const icon of document.querySelectorAll<SVGElement>(`[${ICON_ATTR}]`)) {
      icon.replaceChildren(...(originals.get(icon) ?? []));
      originals.delete(icon);
      icon.removeAttribute(ICON_ATTR);
      icon.style.removeProperty('background-image');
    }
  }
}

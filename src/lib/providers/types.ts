export interface Entry {
  path: string;
  isDirectory: boolean;
  isExpanded?: boolean;
}

export interface LinkTarget {
  path: string;
  isDirectory?: boolean;
}

export interface Provider {
  name: string;
  hosts: RegExp[];
  icons: string;
  parseLink: (url: URL) => LinkTarget | undefined;
  /** Entries that carry no link, such as GitHub's file tree. */
  readEntry?: (icon: Element) => Entry | undefined;
  isDirectory?: (icon: Element) => boolean;
  isExpanded?: (icon: Element) => boolean;
  isLightTheme?: () => boolean | undefined;
}

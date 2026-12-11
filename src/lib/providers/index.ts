import { forgejo, gitea } from './gitea';
import { github } from './github';
import { gitlab } from './gitlab';
import type { Provider } from './types';

export const providers: Provider[] = [github, gitlab, gitea, forgejo];

export function getProvider(hostname: string): Provider | undefined {
  return providers.find((provider) =>
    provider.hosts.some((host) => host.test(hostname)),
  );
}

export type { Entry, LinkTarget, Provider } from './types';

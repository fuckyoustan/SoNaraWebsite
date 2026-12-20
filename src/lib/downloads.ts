import type { DownloadOption, SiteConfig } from '../data/site';

export function getDownloadHref(config: SiteConfig, option: DownloadOption): string {
  return option.primary ? config.primaryDownloadUrl : option.href;
}

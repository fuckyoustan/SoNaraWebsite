import type { SiteConfig } from '../data/site';

export interface SoftwareApplicationSchema {
  '@context': 'https://schema.org';
  '@type': 'SoftwareApplication';
  name: string;
  operatingSystem: 'Android';
  applicationCategory: 'MultimediaApplication';
  description?: string;
  downloadUrl: string;
  license: string;
}

export function buildSoftwareApplicationSchema(config: SiteConfig): SoftwareApplicationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: config.name,
    operatingSystem: 'Android',
    applicationCategory: 'MultimediaApplication',
    ...(config.description ? { description: config.description } : {}),
    downloadUrl: config.primaryDownloadUrl,
    license: config.license,
  };
}

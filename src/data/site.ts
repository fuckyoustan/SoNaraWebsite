export interface SiteConfig {
  name: string;
  repositoryUrl: string;
  releasesUrl: string;
  primaryDownloadUrl: string;
  license: string;
  androidRequirement?: string;
  description?: string;
}

export interface Feature {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  screenshot: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  label: string;
}

export interface DownloadOption {
  label: string;
  description: string;
  href: string;
  primary?: boolean;
  meta?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  summary: string;
  href: string;
}

export interface SiteContent {
  config: SiteConfig;
  features: Feature[];
  screenshots: Screenshot[];
  downloadOptions: DownloadOption[];
  changelog: ChangelogEntry[];
}

export const siteData: SiteContent = {
  config: {
    name: 'SoNara',
    repositoryUrl: 'https://github.com/fuckyoustan/SoNara',
    releasesUrl: 'https://github.com/fuckyoustan/SoNara/releases',
    primaryDownloadUrl: 'https://github.com/fuckyoustan/SoNara/releases/latest',
    license: 'GPL-3.0',
    androidRequirement: 'Android 8.0+',
    description:
      'A privacy-respecting YouTube and YouTube Music client for Android with recommendations that stay on your device.',
  },
  features: [
    {
      id: 'video',
      eyebrow: 'Watch your way',
      title: 'A calmer way to watch.',
      description:
        'High-quality playback, SponsorBlock, DeArrow, picture-in-picture, downloads, chapters, and gestures in one focused experience.',
      screenshot: '/screenshots/home.webp',
    },
    {
      id: 'music',
      eyebrow: 'Make room for music',
      title: 'Your music, in motion.',
      description:
        'A dedicated player with album art, queue control, synchronized lyrics, background playback, and a persistent mini player.',
      screenshot: '/screenshots/video-player.webp',
    },
    {
      id: 'recommendations',
      eyebrow: 'FlowNeuro engine',
      title: 'Recommendations that stay local.',
      description:
        'SoNara learns from your listening and viewing patterns on your device. No account, telemetry, or remote profile is required.',
      screenshot: '/screenshots/home.webp',
    },
    {
      id: 'library',
      eyebrow: 'Keep your library close',
      title: 'Everything you return to.',
      description:
        'Local history, favorites, custom playlists, subscriptions, shorts bookmarking, downloads, and continue watching in one place.',
      screenshot: '/screenshots/shorts.webp',
    },
    {
      id: 'privacy',
      eyebrow: 'Designed for privacy',
      title: 'Your habits belong to you.',
      description:
        'No Google account is required. Your data stays on your phone, and you can export or delete it whenever you choose.',
      screenshot: '/screenshots/video-player.webp',
    },
  ],
  screenshots: [
    {
      src: '/screenshots/home.webp',
      alt: 'SoNara home feed showing video recommendations',
      label: 'Home feed',
    },
    {
      src: '/screenshots/video-player.webp',
      alt: 'SoNara video player with playback controls',
      label: 'Video player',
    },
    {
      src: '/screenshots/shorts.webp',
      alt: 'SoNara shorts feed',
      label: 'Shorts',
    },
  ],
  downloadOptions: [
    {
      label: 'Latest release',
      description: 'Get the current stable Android build.',
      href: 'https://github.com/fuckyoustan/SoNara/releases/latest',
      primary: true,
      meta: 'GitHub Releases',
    },
    {
      label: 'Nightly build',
      description: 'Try the newest build from the main branch.',
      href: 'https://github.com/fuckyoustan/SoNara/releases/tag/nightly',
      meta: 'For early testers',
    },
  ],
  changelog: [],
};

export function validateSiteData(site: SiteContent): string[] {
  const errors: string[] = [];

  if (!site.config.name.trim()) errors.push('config.name is required');
  if (!site.config.repositoryUrl.trim()) errors.push('config.repositoryUrl is required');
  if (!site.config.releasesUrl.trim()) errors.push('config.releasesUrl is required');
  if (!site.config.primaryDownloadUrl.trim()) errors.push('config.primaryDownloadUrl is required');
  if (!site.config.license.trim()) errors.push('config.license is required');
  if (site.features.length === 0) errors.push('features must not be empty');
  if (site.screenshots.length === 0) errors.push('screenshots must not be empty');
  if (!site.downloadOptions.some((option) => option.primary)) {
    errors.push('downloadOptions must include a primary option');
  }

  return errors;
}

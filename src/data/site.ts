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
  video?: string;
  videoHeight?: number;
  poster?: string;
}

interface DownloadOptionDetails {
  label: string;
  description: string;
  meta?: string;
}

export type DownloadOption = DownloadOptionDetails & (
  | { primary: true; href?: never }
  | { primary?: false; href: string }
);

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
    primaryDownloadUrl: 'https://github.com/fuckyoustan/SoNara/releases',
    license: 'GPL-3.0',
    androidRequirement: 'Android 8.0+',
    description:
      'A privacy-respecting YouTube and YouTube Music client with recommendations that stay on your device.',
  },
  features: [
    {
      id: 'video',
      eyebrow: 'Watch your way',
      title: 'A calmer way to watch.',
      description:
        'High-quality playback, SponsorBlock, DeArrow, picture-in-picture, downloads, chapters, and gestures in one focused experience.',
      screenshot: '/screenshots/video-player.webp',
    },
    {
      id: 'music',
      eyebrow: 'Make room for music',
      title: 'Your music, in motion.',
      description:
        'A dedicated player with album art, queue control, synchronized lyrics, background playback, and a persistent mini player.',
      screenshot: '/screenshots/music-player.webp',
    },
    {
      id: 'recommendations',
      eyebrow: 'FlowNeuro engine',
      title: 'Recommendations that stay local.',
      description:
        'SoNara learns from your listening and viewing patterns on your device. No account, telemetry, or remote profile is required.',
      screenshot: '/screenshots/your-taste.webp',
    },
    {
      id: 'library',
      eyebrow: 'Keep your library close',
      title: 'Everything you return to.',
      description:
        'Local history, favorites, custom playlists, subscriptions, shorts bookmarking, downloads, and continue watching in one place.',
      screenshot: '/screenshots/library.webp',
    },
    {
      id: 'privacy',
      eyebrow: 'Designed for privacy',
      title: 'Your habits belong to you.',
      description:
        'No Google account is required. Your data stays on your phone, and you can export or delete it whenever you choose.',
      screenshot: '/screenshots/video-player.webp',
    },
    {
      id: 'themes',
      eyebrow: 'Express yourself',
      title: 'Set the mood. Make it yours.',
      description: 'Choose from eleven themes, including OLED black, Ocean Blue, and Purple Nebula. Built with Jetpack Compose and Material 3 to feel right at home on Android.',
      screenshot: '/screenshots/music-player.webp',
    },
  ],
  screenshots: [
    {
      src: '/screenshots/home.webp',
      alt: 'SoNara home feed showing video recommendations',
      label: 'Home feed',
      video: '/videos/home.mp4',
      videoHeight: 1044,
      poster: '/videos/home-poster.webp',
    },
    {
      src: '/screenshots/video-player.webp',
      alt: 'SoNara video player with playback controls',
      label: 'Video player',
      video: '/videos/video-player.mp4',
      poster: '/videos/video-player-poster.webp',
    },
    {
      src: '/screenshots/music-player.webp',
      alt: 'The music player with album artwork and playback controls',
      label: 'Music player',
      video: '/videos/music-player.mp4',
      poster: '/videos/music-player-poster.webp',
    },
    {
      src: '/screenshots/your-taste.webp',
      alt: 'On-device recommendation profile and taste dashboard',
      label: 'Your taste',
    },
    {
      src: '/screenshots/library.webp',
      alt: 'Personal library with saved media and playlists',
      label: 'Your library',
    },
    {
      src: '/screenshots/shorts.webp',
      alt: 'SoNara shorts feed',
      label: 'Shorts',
    },
  ],
  downloadOptions: [
    {
      label: 'Browse releases',
      description: 'Find published Android builds on GitHub.',
      primary: true,
      meta: 'GitHub Releases',
    },
    {
      label: 'Read the source',
      description: 'Follow development or build SoNara yourself.',
      href: 'https://github.com/fuckyoustan/SoNara',
      meta: 'Open development',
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

export type HeroScreenshots = [Screenshot, Screenshot, Screenshot];

const heroLabels = ['Music', 'Home', 'Video'] as const;

export function selectHeroScreenshots(screenshots: Screenshot[]): HeroScreenshots {
  const picks = heroLabels.map(required => screenshots.find(({ label }) => {
    const key = required.toLowerCase();
    return label.toLowerCase() === key || label.toLowerCase().startsWith(key);
  }));
  const missing = heroLabels.filter((_, i) => !picks[i]);
  if (missing.length > 0) throw new Error(`Hero is missing a required screenshot label: ${missing.join(', ')}.`);
  return [picks[0]!, picks[1]!, picks[2]!];
}

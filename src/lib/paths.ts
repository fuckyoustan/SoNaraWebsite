/** Prefix local assets for both custom domains and project sites such as GitHub Pages. */
export const withBase = (path: string): string => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

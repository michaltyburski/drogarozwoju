export const siteConfig = {
  name: 'Droga Rozwoju',
  shortName: 'Droga Rozwoju',
  description:
    'Indywidualny coaching dla profesjonalistów i osób pragnących świadomego rozwoju.',
  authorName: 'Michał Tyburski',
  locale: 'pl_PL',
  type: 'website',
};

const DEFAULT_SITE_URL = 'https://drogarozwoju.eu';

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!envUrl) {
    return DEFAULT_SITE_URL;
  }

  return envUrl.startsWith('http') ? envUrl : `https://${envUrl}`;
}

export function getAbsoluteUrl(path = '/'): string {
  return new URL(path, getSiteUrl()).toString();
}

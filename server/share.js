export const ORIGIN = 'https://movievault.ashwin.co.in';
const PAGES = {
  search: [
    'Search',
    'Find any film, series or anime and see where it streams.',
  ],
  vault: ['Your vault', 'Everything you want to watch, with where it streams.'],
  universes: [
    'Universes',
    'Every franchise, in release order, with where each chapter streams.',
  ],
};

export function pageMeta(page) {
  const [name, description] = PAGES[page];
  return {
    path: `/${page}`,
    title: `${name} · MovieVault`,
    description,
    type: 'website',
    image: `${ORIGIN}/og/${page}.jpg?v=1`,
    imageType: 'image/jpeg',
  };
}

export const SHARE_PAGES = Object.keys(PAGES);

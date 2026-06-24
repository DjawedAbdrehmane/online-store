export const collections = [
  {
    id: 'omrum-bracelets',
    slug: 'omrum-bracelets',
    name: 'Ömrüm Bracelets',
    description: 'Our signature collection of couple bracelets',
    image: '/images/collections/omrum-bracelets.jpg',
  },
  {
    id: 'heart-charm',
    slug: 'heart-charm',
    name: 'With Heart Charm',
    description: 'Bracelets featuring heart-shaped charms and cutouts',
    image: '/images/collections/heart-charm.jpg',
  },
  {
    id: 'name-engraved',
    slug: 'name-engraved',
    name: 'Name Engraved',
    description: 'Personalized bracelets with custom name engraving',
    image: '/images/collections/name-engraved.jpg',
  },
];

export function getCollectionBySlug(slug) {
  return collections.find((c) => c.slug === slug) || null;
}

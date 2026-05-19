import type { Artwork, CharityPlacement, Global, HomePage, NewsPost, Partner } from '@/types'

export const mockArtworks: Artwork[] = [
  {
    id: '1',
    slug: 'the-golden-hour',
    title: 'The Golden Hour',
    artist: { id: '1', name: 'Elena Vasquez', slug: 'elena-vasquez' },
    medium: 'Oil on Canvas',
    type: 'Painting',
    year: 2021,
    size: '91 × 122 cm',
    framedSize: '98 × 129 cm',
    rarity: 'unique',
    condition: 'mint',
    signature: true,
    series: 'Liminal Light',
    status: 'available',
    provenance: 'Acquired directly from the artist in 2021.',
    description: 'A luminous exploration of the threshold between day and night.',
    imageUrl: 'https://picsum.photos/seed/art001/400/533',
  },
  {
    id: '2',
    slug: 'urban-reflections',
    title: 'Urban Reflections',
    artist: { id: '2', name: 'Marcus Chen', slug: 'marcus-chen' },
    medium: 'Photography',
    type: 'Photography',
    year: 2020,
    size: '60 × 80 cm',
    framedSize: '66 × 86 cm',
    rarity: 'limited-edition',
    condition: 'mint',
    signature: true,
    series: 'City Spaces',
    status: 'available',
    imageUrl: 'https://picsum.photos/seed/art002/400/533',
  },
  {
    id: '3',
    slug: 'silent-waters',
    title: 'Silent Waters',
    artist: { id: '3', name: 'Amara Osei', slug: 'amara-osei' },
    medium: 'Watercolour',
    type: 'Painting',
    year: 2019,
    size: '76 × 56 cm',
    rarity: 'unique',
    condition: 'excellent',
    signature: true,
    status: 'donated',
    placementOrg: 'City Children\'s Hospital',
    imageUrl: 'https://picsum.photos/seed/art003/400/533',
  },
  {
    id: '4',
    slug: 'fracture-lines',
    title: 'Fracture Lines',
    artist: { id: '4', name: 'Isla Brennan', slug: 'isla-brennan' },
    medium: 'Mixed Media',
    type: 'Mixed-Media',
    year: 2022,
    size: '120 × 90 cm',
    framedSize: '128 × 98 cm',
    rarity: 'unique',
    condition: 'mint',
    signature: true,
    series: 'Fault Lines',
    status: 'sold',
    imageUrl: 'https://picsum.photos/seed/art004/400/533',
  },
  {
    id: '5',
    slug: 'morning-ceremony',
    title: 'Morning Ceremony',
    artist: { id: '1', name: 'Elena Vasquez', slug: 'elena-vasquez' },
    medium: 'Oil on Canvas',
    type: 'Painting',
    year: 2023,
    size: '100 × 150 cm',
    framedSize: '108 × 158 cm',
    rarity: 'unique',
    condition: 'mint',
    signature: true,
    series: 'Liminal Light',
    status: 'available',
    imageUrl: 'https://picsum.photos/seed/art005/400/533',
  },
  {
    id: '6',
    slug: 'the-weight-of-sky',
    title: 'The Weight of Sky',
    artist: { id: '5', name: 'David Okafor', slug: 'david-okafor' },
    medium: 'Acrylic',
    type: 'Painting',
    year: 2021,
    size: '80 × 100 cm',
    rarity: 'unique',
    condition: 'excellent',
    signature: false,
    status: 'available',
    imageUrl: 'https://picsum.photos/seed/art006/400/533',
  },
]

export const mockHomePage: HomePage = {
  heroTitle: 'Discover the Commonwealth Collection',
  heroSubtitle:
    'A curated gallery of exceptional artworks — each piece a testament to creativity, culture, and giving back.',
  featuredArtworks: mockArtworks.slice(0, 4),
}

export const mockNewsPosts: NewsPost[] = [
  {
    id: '1',
    slug: 'new-acquisitions-2024',
    title: 'New Acquisitions: Spring 2024',
    category: 'news',
    publishedAt: '2024-03-15T00:00:00.000Z',
  },
  {
    id: '2',
    slug: 'donation-city-childrens-hospital',
    title: 'Commonwealth Donates to City Children\'s Hospital',
    category: 'news',
    publishedAt: '2024-02-08T00:00:00.000Z',
  },
]

export const mockCharityPlacements: CharityPlacement[] = [
  {
    id: '1',
    organizationName: "City Children's Hospital",
    artwork: {
      id: '3',
      title: 'Silent Waters',
      imageUrl: 'https://picsum.photos/seed/art003/400/533',
    },
    story: 'Donated in 2019 to bring calm and beauty to the paediatric ward.',
    placementDate: '2019-11-01',
  },
]

export const mockGlobal: Global = {
  siteName: 'Eagle Commonwealth',
  siteDescription: 'A curated collection of exceptional artworks supporting charitable giving.',
}

export const mockPartners: Partner[] = [
  { id: '1', name: "City Children's Hospital", url: '#' },
  { id: '2', name: 'Arts Foundation', url: '#' },
  { id: '3', name: 'Community Trust', url: '#' },
]

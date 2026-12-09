import type { Artist, Artwork, CharitiesPage, CharityPlacement, ContentPage, Global, HomePage, MissionPage, NavigationLink, NewsPage, NewsPost, Partner, ProcessStep, TeamMember } from '@/types'

export const mockArtworks: Artwork[] = [] // Sample entries removed; content comes from Strapi.

export const mockArtists: Artist[] = [] // Sample entries removed; content comes from Strapi.

export const mockHomePage: HomePage = {
  heroTitle: 'Collected to Be Shared',
  heroSubtitle:
    'The private collection of Dana & Ryan Eagle, built to be given away. Browse the works below. Pieces marked Available can be donated to schools and nonprofits that want them.',
  featuredArtworks: mockArtworks.slice(0, 4),
}

export const mockNewsPosts: NewsPost[] = [
  {
    id: '1',
    slug: 'metropolitan-review-institutional-transparency',
    title: 'The Metropolitan Review: Eagle Commonwealth Sets New Standard for Institutional Transparency',
    category: 'press',
    publishedAt: '2024-10-12T00:00:00.000Z',
    cover: { id: 1, url: 'https://picsum.photos/seed/news001/800/450', alternativeText: 'Metropolitan Review', width: 800, height: 450 },
    seo: { metaTitle: 'Metropolitan Review Coverage', metaDescription: 'An analysis of our open-archive initiative and how it reshapes the relationship between public institutions and private collections.' },
    body: '<p>An analysis of our open-archive initiative and how it reshapes the relationship between public institutions and private collections. Eagle Commonwealth has long been committed to transparency in its operations, and this recognition from the Metropolitan Review underscores the importance of that commitment.</p><p>The open-archive initiative, launched in early 2024, makes the full provenance records of all 200+ works in the collection publicly accessible online. This unprecedented move has been praised by curators, researchers, and art historians alike.</p>',
  },
  {
    id: '2',
    slug: 'thorne-estate-donation-modernist-works',
    title: 'Thorne Estate Donation: 42 Mid-Century Modernist Works Enter Permanent Collection',
    category: 'donations',
    publishedAt: '2024-09-28T00:00:00.000Z',
    cover: { id: 2, url: 'https://picsum.photos/seed/news002/800/450', alternativeText: 'Thorne Estate', width: 800, height: 450 },
    seo: { metaTitle: 'Thorne Estate Donation', metaDescription: 'A significant acquisition of European abstractionism, including previously unseen sketches by Barbara Hepworth.' },
    body: '<p>A significant acquisition of European abstractionism, including previously unseen sketches by Barbara Hepworth. The Thorne Estate bequest represents the largest single donation in Commonwealth history.</p>',
  },
  {
    id: '3',
    slug: 'digital-ethics-analog-curation',
    title: 'Curatorial Notes: The Intersection of Digital Ethics and Analog Curation',
    category: 'art-culture',
    publishedAt: '2024-09-15T00:00:00.000Z',
    seo: { metaTitle: 'Digital Ethics in Curation', metaDescription: 'Dr. Aris Thorne discusses the role of physical galleries in an increasingly digitized art market and the value of tactile observation.' },
    body: '<p>Dr. Aris Thorne discusses the role of physical galleries in an increasingly digitized art market and the value of tactile observation. As digital reproductions become ever more sophisticated, the question of what the physical work offers the viewer has never been more pressing.</p>',
  },
  {
    id: '4',
    slug: 'materiality-age-of-scarcity',
    title: 'Materiality in the Age of Scarcity',
    category: 'art-culture',
    publishedAt: '2024-08-22T00:00:00.000Z',
    cover: { id: 3, url: 'https://picsum.photos/seed/news003/800/450', alternativeText: 'Pigments Research', width: 800, height: 450 },
    seo: { metaTitle: 'Materiality Research Paper', metaDescription: 'A comprehensive white paper on the rising cost of traditional pigment production and its impact on contemporary painters.' },
    body: '<p>A comprehensive white paper on the rising cost of traditional pigment production and its impact on contemporary painters. The research draws on interviews with over 40 working artists across Europe and North America.</p>',
  },
  {
    id: '5',
    slug: 'silent-waters-hospital-donation',
    title: 'Silent Waters Installed at City Children\'s Hospital Paediatric Ward',
    category: 'donations',
    publishedAt: '2024-07-10T00:00:00.000Z',
    seo: { metaTitle: 'Hospital Donation', metaDescription: 'Amara Osei\'s Silent Waters has been permanently installed in the family waiting area of the paediatric ward at City Children\'s Hospital.' },
    body: '<p>Amara Osei\'s <em>Silent Waters</em> has been permanently installed in the family waiting area of the paediatric ward at City Children\'s Hospital. The piece was selected for its calming quality and soft palette.</p>',
  },
  {
    id: '6',
    slug: 'frieze-london-2024-coverage',
    title: 'Frieze London 2024: Eagle Commonwealth Artists in Focus',
    category: 'press',
    publishedAt: '2024-10-08T00:00:00.000Z',
    cover: { id: 4, url: 'https://picsum.photos/seed/news004/800/450', alternativeText: 'Frieze London', width: 800, height: 450 },
    seo: { metaTitle: 'Frieze London 2024', metaDescription: 'Three Commonwealth artists featured prominently in major galleries at this year\'s Frieze London fair.' },
    body: '<p>Three Commonwealth artists featured prominently in major galleries at this year\'s Frieze London fair, bringing significant attention to the collection and its mission.</p>',
  },
  {
    id: '7',
    slug: 'new-acquisitions-spring-2024',
    title: 'New Acquisitions: Spring 2024 — Six Works Enter the Collection',
    category: 'art-culture',
    publishedAt: '2024-03-15T00:00:00.000Z',
    seo: { metaTitle: 'Spring 2024 Acquisitions', metaDescription: 'Six exceptional works entered the Eagle Commonwealth collection this spring, spanning oil, watercolour, and mixed media.' },
    body: '<p>Six exceptional works entered the Eagle Commonwealth collection this spring, spanning oil, watercolour, and mixed media. The acquisitions reflect the collection\'s continued commitment to emerging artists from underrepresented regions.</p>',
  },
  {
    id: '8',
    slug: 'commonwealth-donation-hague-library',
    title: 'Commonwealth Donates Elena Vasquez Study to Hague Public Library',
    category: 'donations',
    publishedAt: '2024-02-08T00:00:00.000Z',
    seo: { metaTitle: 'Hague Library Donation', metaDescription: 'Study in Amber by Elena Vasquez has been installed in the main reading hall of the Hague Public Library.' },
    body: '<p>Study in Amber by Elena Vasquez has been installed in the main reading hall of the Hague Public Library, where it will be seen by an estimated 200,000 visitors annually.</p>',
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
      artistName: 'Amara Osei',
      collectionLabel: 'Contemporary Watercolour',
    },
    story: 'Donated in 2019 to bring calm and beauty to the paediatric ward, where it has remained on permanent display in the family waiting area.',
    placementDate: '2019-11-01',
  },
  {
    id: '2',
    organizationName: 'Hague Public Library',
    artwork: {
      id: '101',
      title: 'Study in Amber',
      imageUrl: 'https://picsum.photos/seed/charity002/400/533',
      artistName: 'Elena Vasquez',
      collectionLabel: 'Liminal Light Series',
    },
    story: 'Installed in the main reading hall in 2021, providing a meditative counterpoint to the intellectual environment of the library.',
    placementDate: '2021-04-15',
  },
  {
    id: '3',
    organizationName: 'Commonwealth State University',
    artwork: {
      id: '102',
      title: 'Composition in Midnight',
      imageUrl: 'https://picsum.photos/seed/charity003/400/533',
      artistName: 'David Okafor',
      collectionLabel: 'Abstract Collection',
    },
    story: 'Placed in the university\'s main atrium in 2022, exposing thousands of students annually to contemporary African abstract painting.',
    placementDate: '2022-09-01',
  },
  {
    id: '4',
    organizationName: "St. Jude Memorial Hospital",
    artwork: {
      id: '103',
      title: 'First Light',
      imageUrl: 'https://picsum.photos/seed/charity004/400/533',
      artistName: 'Marcus Chen',
      collectionLabel: 'City Spaces Series',
    },
    story: 'Donated to the oncology unit in 2023, selected for its capacity to evoke a sense of quiet and possibility during difficult moments.',
    placementDate: '2023-03-20',
  },
  {
    id: '5',
    organizationName: 'Central Public Library',
    artwork: {
      id: '104',
      title: 'Cartography of Calm',
      imageUrl: 'https://picsum.photos/seed/charity005/400/533',
      artistName: 'Isla Brennan',
      collectionLabel: 'Fault Lines Series',
    },
    story: 'Displayed in the children\'s reading section since 2023, sparking conversations about maps, geology, and the beauty of natural systems.',
    placementDate: '2023-07-10',
  },
  {
    id: '6',
    organizationName: 'Riverside Senior Living',
    artwork: {
      id: '105',
      title: 'Afternoon, Lingering',
      imageUrl: 'https://picsum.photos/seed/charity006/400/533',
      artistName: 'Elena Vasquez',
      collectionLabel: 'Liminal Light Series',
    },
    story: 'Placed in the communal lounge in 2024, chosen by residents themselves from a curated selection of works proposed by Eagle Commonwealth.',
    placementDate: '2024-02-01',
  },
]

export const mockNavigationLinks: NavigationLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Mission', href: '/mission' },
  { label: 'Charities', href: '/charities' },
  { label: 'Artists', href: '/artists' },
  { label: 'News', href: '/news' },
]

export const mockGlobal: Global = {
  siteName: 'Eagle Commonwealth',
  siteDescription: 'A curated collection of exceptional artworks supporting charitable giving.',
  navigationLinks: mockNavigationLinks,
}

export const mockPartners: Partner[] = [
  { id: '1', name: "City Children's Hospital", url: '#' },
  { id: '2', name: 'Arts Foundation', url: '#' },
  { id: '3', name: 'Community Trust', url: '#' },
]

export const mockTeamMembers: TeamMember[] = [
  {
    name: 'Dana Eagle',
    role: 'Chief Curator',
    bio: 'Chooses every piece in the collection. Runs a construction company focused on schools and public buildings, which is where she first noticed how many walls were left bare.',
  },
  {
    name: 'Ryan Eagle',
    role: 'Founder, Acquisitions & Finance',
    bio: 'Bought the two paintings that started it all. Handles the business side of the collection so Dana can focus on the art.',
  },
]

export const mockProcessSteps: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discover',
    description: 'Dana leads the search, finding artists and works with something to say, mostly American, in every medium.',
    dark: false,
  },
  {
    stepNumber: '02',
    title: 'Collect',
    description: 'We bring each piece into the collection, document it, and care for it until it finds the right home.',
    dark: true,
  },
  {
    stepNumber: '03',
    title: 'Donate',
    description: 'We give the work to schools and 501(c) nonprofits, so it can be seen every day by the people who walk past it.',
    dark: false,
  },
]

export const mockAboutPage: ContentPage = {
  title: 'We Collect to Give Freely',
  intro:
    'Eagle Commonwealth is the personal art collection of Dana & Ryan Eagle. We collect work we love, then give it to the schools and nonprofits that need it most.',
  body: [
    "Eagle Commonwealth started with two paintings and a surprise. Nearly twenty years after Ryan Eagle bought them, he discovered they had quietly become the best investment he'd ever made, outperforming almost every other asset he owned. Art, it turned out, had been worth paying attention to all along.",
    "So we started paying attention. Dana, whose eye has always been far better than Ryan's, became the collection's curator, while Ryan handled the business side. We explored new artists, mostly American, across every medium, and before long we owned more art than our walls could hold.",
    "At the same time, Dana's construction company was remodeling schools and public buildings, and she kept noticing the same thing: freshly painted hallways and classrooms with nothing on the walls. The answer was sitting in our storage room. We began donating art, then buying more, then donating more. That's still the whole plan.",
    "We have no agenda beyond this: art should be within everyone's reach. That's why it's called the Commonwealth.",
  ].join('\n\n'),
  teamMembers: mockTeamMembers,
  processSteps: mockProcessSteps,
}

export const mockCharitiesPage: CharitiesPage = {
  title: 'Our Commitment',
  intro:
    'Art belongs to the public domain. The Eagle Commonwealth is dedicated to disseminating cultural heritage beyond the walls of our primary institution. Through our charitable placements programme, we systematically allocate select works from our deep archive to civic, educational, and medical institutions across the nation.',
  commitmentTitle: 'Our Commitment',
  commitmentSubtitle:
    'Art belongs to the public domain. The Eagle Commonwealth is dedicated to disseminating cultural heritage beyond the walls of our primary institution. Through our charitable placements programme, we systematically allocate select works from our deep archive to civic, educational, and medical institutions across the nation.',
  orgTypes: [
    { label: 'Educational Institutions', iconKey: 'school' },
    { label: 'Regional Hospitals', iconKey: 'hospital' },
    { label: 'Museums & Galleries', iconKey: 'museum' },
    { label: 'Public Libraries', iconKey: 'library' },
    { label: 'Community Centers', iconKey: 'community' },
    { label: 'Senior Care Facilities', iconKey: 'elderly' },
  ],
  ctaBadge: 'Custodianship Programme',
  ctaTitle: 'Apply for a Donation',
  ctaSubtitle:
    'Is your institution interested in becoming a custodian of cultural heritage? We are currently accepting applications for the upcoming exhibition year.',
  ctaBtnLabel: 'Submit Application',
}

export const mockMissionPage: MissionPage = {
  "title": "Our Mission",
  "intro": "Our mission is simple: collect art we love, then share it with the people who will see it every day.",
  "body": "Dana and Ryan Eagle collect fine art because they love it. Dana chooses the work, mostly by American artists and across every medium, and Ryan looks after the business side. Over time the walls at home filled up, and the question became what to do with the art they could not hang.\n\nThe answer is to give it away. We donate work to schools and 501(c) nonprofits, where it can be seen every day by the people who walk past it. We have no agenda beyond making art accessible to everyone.",
  "tickerItems": [
    "Art Belongs to Everyone",
    "Collected to Be Shared",
    "Schools First",
    "Donated to Schools & Nonprofits",
    "Est. 2025"
  ],
  "heroBadge": "Our Mission",
  "heroHeadlinePart1": "Art Belongs",
  "heroHeadlinePart2": "to",
  "heroHeadlineAccent": "Everyone.",
  "heroSubtitle": "Dana & Ryan Eagle collect fine art and donate it to schools and nonprofits. Our mission is simple: make art accessible to everyone, with no agenda beyond that.",
  "heroPrimaryBtnLabel": "Request a Donation",
  "heroPrimaryBtnHref": "/charities",
  "heroSecondaryBtnLabel": "Browse the Artists",
  "heroSecondaryBtnHref": "/artists",
  "heroCardLabel": "Eagle Commonwealth\nPrivate Collection",
  "heroWorksCount": "5",
  "heroPlacementsCount": "0",
  "caseSectionLabel": "Our Mission",
  "caseTitle": "Why we collect",
  "blockquote": "We collect to share. Art should be within everyone's reach.",
  "blockquoteAuthor": "Dana & Ryan Eagle",
  "valueCards": [
    {
      "number": "01",
      "title": "Collect What We Love",
      "description": "We buy work we connect with personally, mostly by American artists, in every medium."
    },
    {
      "number": "02",
      "title": "Give It Away",
      "description": "Schools and 501(c) nonprofits are first in line. Donated work is meant to be seen every day."
    },
    {
      "number": "03",
      "title": "Care for the Work",
      "description": "Each piece is documented and looked after until it finds the right home."
    },
    {
      "number": "04",
      "title": "No Agenda",
      "description": "We have no political ideology and no message to sell. The art speaks for itself.",
      "dark": true
    }
  ],
  "correspondence": "We are a private collection, not a gallery and not an institution with a message to push. We hold no political ideology. We believe art makes the rooms people live and learn in a little better, and that everyone deserves to have it.",
  "correspondenceAuthor": "Dana & Ryan Eagle",
  "correspondenceYear": "2025"
}

export const mockNewsPage: NewsPage = {
  featuredLabel: 'Featured Editorial',
  newsletterBadge: 'Communications',
  newsletterTitle: 'Subscribe to the Commonwealth Journal',
  newsletterSubtitle: 'Weekly insights into the intersection of heritage, art, and the future of institutional curation.',
  newsletterBtnLabel: 'Join Dispatch',
}

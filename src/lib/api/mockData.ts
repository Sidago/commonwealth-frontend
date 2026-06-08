import type { Artist, Artwork, CharitiesPage, CharityPlacement, ContentPage, Global, HomePage, MissionPage, NavigationLink, NewsPage, NewsPost, Partner, ProcessStep, TeamMember } from '@/types'

export const mockArtworks: Artwork[] = [
  {
    id: '1',
    documentId: 'mock-artwork-001',
    slug: 'the-golden-hour',
    title: 'The Golden Hour',
    artist: { id: '1', name: 'Elena Vasquez', slug: 'elena-vasquez' },
    medium: 'Oil on Canvas',
    type: 'Contemporary',
    year: 2021,
    size: '91 × 122 cm',
    framedSize: '98 × 129 cm',
    rarity: 'unique',
    condition: 'mint',
    signature: true,
    series: 'Liminal Light',
    collectionStatus: 'available',
    provenance:
      'Commissioned by Eagle Commonwealth directly from Elena Vasquez in early 2021 following her solo exhibition at the Meridian Gallery, London. The work was created over a three-month period in the artist\'s south London studio and delivered to the collection in October 2021. This is the only large-format oil from the Liminal Light series retained by the collection; the remaining works were acquired by private European collectors.',
    description:
      'The Golden Hour suspends the viewer at the precise threshold where daylight concedes to dusk — a moment so brief it resists definition. Vasquez applies oil in translucent strata, each layer a separate session, so that light seems to emanate from within the canvas rather than fall upon its surface. The architecture in the background is deliberately ambiguous: towers that could belong to any city, or none. The painting asks whether the golden hour is a gift of the sky or a projection of the mind that perceives it.',
    imageUrl: 'https://picsum.photos/seed/art001/800/1067',
  },
  {
    id: '2',
    documentId: 'mock-artwork-002',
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
    collectionStatus: 'donated',
    placementOrg: 'Hague Public Library',
    provenance:
      'Edition 2 of 5. Acquired at the 2020 Art Basel Hong Kong satellite fair through the gallery representation of Chen\'s work by Wren & Soho Projects. The print is mounted on archival aluminium dibond and housed in a custom museum-glass frame. The full edition of five is distributed across collections in Singapore, London, New York, and Toronto.',
    description:
      'Taken at 4:47am on a wet Tuesday in the financial district, Urban Reflections captures the moment when a city\'s infrastructure becomes its portrait. Chen was on assignment for an architecture journal when he turned his lens downward and found the skyline reproduced in perfect inversion across the pavement. The resulting image collapses vertical and horizontal, above and below, into a single ambiguous plane — the city studying itself.',
    imageUrl: 'https://picsum.photos/seed/art002/800/1067',
  },
  {
    id: '3',
    documentId: 'mock-artwork-003',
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
    collectionStatus: 'donated',
    placementOrg: "City Children's Hospital",
    provenance:
      'Acquired directly from the artist following her residency at the Commonwealth Studios programme in 2019. The work was selected by the Eagle Commonwealth trustees as a donation candidate for its capacity to create calm within institutional environments. In November 2019 it was installed in the paediatric ward\'s family waiting area at City Children\'s Hospital, where it has remained on permanent loan.',
    description:
      'Osei painted Silent Waters during a period of personal convalescence, working in slow sessions with highly diluted pigments that required each layer to dry fully before the next could begin. The result is a surface of extraordinary quietness — pools of blue-grey that recede without a defined horizon. Hospital staff have noted that patients and families consistently pause in front of the work. Osei intended it as a painting you could breathe with.',
    imageUrl: 'https://picsum.photos/seed/art003/800/1067',
  },
  {
    id: '4',
    documentId: 'mock-artwork-004',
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
    collectionStatus: 'sold',
    provenance:
      'Acquired at the artist\'s degree show at the Royal College of Art in June 2022 and held in the Eagle Commonwealth collection for fourteen months before being sold to a private collector in New York in August 2023. Brennan had not yet exhibited commercially at the time of acquisition; Fracture Lines was her largest mixed-media work to date.',
    description:
      'Brennan scores and tears her paper substrate before painting begins, so the work carries its own damage as a formal element. Fracture Lines layers graphite, acrylic, collaged cartographic fragments, and resin over a surface that has been deliberately destabilised. The result reads simultaneously as landscape, wound, and map. Brennan was researching fault-line geology when she began the series; she is interested in the idea that the earth\'s most catastrophic events leave beautiful traces.',
    imageUrl: 'https://picsum.photos/seed/art004/800/1067',
  },
  {
    id: '5',
    documentId: 'mock-artwork-005',
    slug: 'morning-ceremony',
    title: 'Morning Ceremony',
    artist: { id: '1', name: 'Elena Vasquez', slug: 'elena-vasquez' },
    medium: 'Oil on Canvas',
    type: 'Contemporary',
    year: 2023,
    size: '100 × 150 cm',
    framedSize: '108 × 158 cm',
    rarity: 'unique',
    condition: 'mint',
    signature: true,
    series: 'Liminal Light',
    collectionStatus: 'available',
    provenance:
      'The second work by Elena Vasquez acquired for the Eagle Commonwealth collection, Morning Ceremony was purchased from the artist\'s studio in March 2023 prior to its exhibition in the group show Threshold at Victoria Miro, London. It is the largest canvas in the Liminal Light series.',
    description:
      'Where The Golden Hour is suspended in late day, Morning Ceremony is propulsive — the light arrives rather than departing. Vasquez describes the work as a painting about the ritual of beginning: the deliberate act of facing a new day as if it were the first. Figures are implied but never resolved; they exist as smudged light on an already luminous ground. The titanium white horizon at the painting\'s upper third is applied with a palette knife in a single uninterrupted gesture.',
    imageUrl: 'https://picsum.photos/seed/art005/800/1067',
  },
  {
    id: '6',
    documentId: 'mock-artwork-006',
    slug: 'the-weight-of-sky',
    title: 'The Weight of Sky',
    artist: { id: '5', name: 'David Okafor', slug: 'david-okafor' },
    medium: 'Acrylic',
    type: 'Abstract',
    year: 2021,
    size: '80 × 100 cm',
    rarity: 'unique',
    condition: 'excellent',
    signature: false,
    collectionStatus: 'donated',
    placementOrg: 'Commonwealth State University',
    provenance:
      'Acquired from the artist\'s representation at Craft Space Gallery, Lagos, in December 2021. Okafor chose not to sign the canvas — the absence of signature is intentional, a statement about collective authorship and the limits of individual ownership. The work was shipped directly from Lagos to the Eagle Commonwealth storage facility in London.',
    description:
      'Okafor builds his surfaces through accumulation: hundreds of thin acrylic layers applied over weeks, each one altering the colour temperature of everything beneath it. The Weight of Sky appears different in artificial and natural light — in daylight the dominant tone is ash-blue; under gallery lighting it shifts toward a warm charcoal. Okafor is interested in painting as meteorology, in the way atmosphere has mass and colour and moves through us as much as around us.',
    imageUrl: 'https://picsum.photos/seed/art006/800/1067',
  },
]

export const mockArtists: Artist[] = [
  {
    id: '1',
    documentId: 'mock-artist-001',
    name: 'Elena Vasquez',
    slug: 'elena-vasquez',
    portrait: { id: 1, url: 'https://picsum.photos/seed/portrait001/600/700', alternativeText: 'Elena Vasquez' },
    movement: 'Contemporary',
    nationality: 'Spanish · b. 1982',
    bio: `Elena Vasquez was born in Seville and trained at the Escuela de Arte de Sevilla before completing a postgraduate residency at the Slade School of Fine Art, London, where she has been based since 2009.\n\nHer practice centres on the phenomenon of liminal light — the brief, charged moments of dusk and dawn when the quality of light resists description. Working in oil on large-format canvas, she builds paintings over months, applying and removing layers until the surface holds what she calls "accumulated time." The resulting work reads simultaneously as landscape, atmosphere, and emotional state.\n\nVasquez has said that she is not interested in depicting a specific place but in capturing the psychological weight of transition — the sensation of standing at a threshold. Her Liminal Light series, begun in 2018 and ongoing, has been acquired by collectors across Europe, the Middle East, and North America. Eagle Commonwealth holds two works from this series.`,
    exhibitions: [
      { year: '2023', location: 'London', title: 'Threshold — Victoria Miro' },
      { year: '2022', location: 'Madrid', title: 'Luz Líminal — Galería Juana de Aizpuru' },
      { year: '2020', location: 'New York', title: 'New Acquisitions — Pace Gallery' },
    ],
    museumReps: [
      { city: 'London', country: 'UK', museum: 'Tate Modern' },
      { city: 'Madrid', country: 'ES', museum: 'Museo Reina Sofía' },
    ],
  },
  {
    id: '2',
    documentId: 'mock-artist-002',
    name: 'Marcus Chen',
    slug: 'marcus-chen',
    portrait: { id: 2, url: 'https://picsum.photos/seed/portrait002/600/700', alternativeText: 'Marcus Chen' },
    movement: 'Contemporary Photography',
    nationality: 'British–Hong Kong · b. 1978',
    bio: `Marcus Chen studied documentary photography at the London College of Communication before spending five years as a photojournalist based in Hong Kong and Singapore. His editorial work appeared in The New York Times Magazine, Der Spiegel, and Monocle before he shifted his focus to long-form fine art practice in 2015.\n\nHis City Spaces series investigates the double nature of urban infrastructure — the way cities produce accidental beauty at moments of low human traffic. He photographs exclusively between 2am and 6am, when artificial light dominates and the built environment becomes most legible as pure form.\n\nChen prints exclusively on archival aluminium dibond in tightly controlled limited editions of five. His work is held in private collections across Asia, North America, and the UK. He is represented by Wren & Soho Projects, London and Hong Kong.`,
    exhibitions: [
      { year: '2021', location: 'Hong Kong', title: 'City Spaces — Art Basel HK' },
      { year: '2019', location: 'London', title: 'Nocturne — Wren & Soho Projects' },
    ],
    museumReps: [
      { city: 'Hong Kong', country: 'HK', museum: 'M+ Museum' },
      { city: 'London', country: 'UK', museum: 'Victoria & Albert Museum' },
    ],
  },
  {
    id: '3',
    documentId: 'mock-artist-003',
    name: 'Amara Osei',
    slug: 'amara-osei',
    portrait: { id: 3, url: 'https://picsum.photos/seed/portrait003/600/700', alternativeText: 'Amara Osei' },
    movement: 'Contemporary',
    nationality: 'Ghanaian · b. 1986',
    bio: `Amara Osei was born in Accra and trained at the Ghanatta College of Art and Design before relocating to London on a Chevening Scholarship to study at the Royal College of Art. She now divides her time between London and Accra.\n\nHer watercolour practice is meditative and slow. Osei uses highly diluted pigments applied in dozens of sessions, allowing each layer to dry completely before the next is added. The resulting surfaces have an almost luminous transparency — pools of colour that recede rather than occupy space.\n\nOsei's work is concerned with stillness as an active state: the quiet that holds beneath disruption, the calm that precedes and follows difficulty. She frequently creates works for specific institutional contexts, believing that paintings can participate in the emotional life of a building. Her work at City Children's Hospital, donated through Eagle Commonwealth, is among her most cited placements.`,
    exhibitions: [
      { year: '2022', location: 'Accra', title: 'Still — Gallery 1957' },
      { year: '2019', location: 'London', title: 'Commonwealth Studios Residency Exhibition' },
    ],
    museumReps: [
      { city: 'Accra', country: 'GH', museum: 'National Museum of Ghana' },
    ],
  },
  {
    id: '4',
    documentId: 'mock-artist-004',
    name: 'Isla Brennan',
    slug: 'isla-brennan',
    portrait: { id: 4, url: 'https://picsum.photos/seed/portrait004/600/700', alternativeText: 'Isla Brennan' },
    movement: 'Contemporary',
    nationality: 'Irish · b. 1994',
    bio: `Isla Brennan is among the most discussed graduates of the Royal College of Art's Painting programme (class of 2022). Her practice combines drawing, photography, cartography, and layered acrylic and resin to produce large-format mixed-media works that operate simultaneously as physical objects and as conceptual arguments.\n\nBrennan is interested in damage as a visual and material category — the way physical systems record stress, fracture, and deformation. Her Fault Lines series draws directly on geological research into tectonic fault-line patterns, translating seismic data into visual compositions. The results carry an uncanny legibility: they read as landscape, as wound, and as map at once.\n\nAlthough only recently graduated, Brennan has attracted attention from major international collectors and institutions. Her work was acquired by Eagle Commonwealth before her first commercial exhibition, making it one of the youngest acquisitions in the collection.`,
    exhibitions: [
      { year: '2022', location: 'London', title: 'RCA Degree Show — Royal College of Art' },
      { year: '2023', location: 'New York', title: 'New Voices — Almine Rech Gallery' },
    ],
    museumReps: [
      { city: 'Dublin', country: 'IE', museum: 'Irish Museum of Modern Art' },
    ],
  },
  {
    id: '5',
    documentId: 'mock-artist-005',
    name: 'David Okafor',
    slug: 'david-okafor',
    portrait: { id: 5, url: 'https://picsum.photos/seed/portrait005/600/700', alternativeText: 'David Okafor' },
    movement: 'Abstract',
    nationality: 'Nigerian · b. 1975',
    bio: `David Okafor was born in Lagos and studied at the Yaba College of Technology before undertaking further study in Paris and Berlin. He returned to Lagos in 2005 and has been based there since, working from a large studio in the Surulere district.\n\nOkafor's practice is built on extreme patience. He works with acrylic applied in extremely thin layers — sometimes hundreds per canvas — allowing each to dry before the next is added. The process takes months per work and produces surfaces of considerable chromatic complexity: colours that shift under different lighting conditions and appear to contain light rather than reflect it.\n\nHe is interested in what he calls "atmospheric painting" — the idea that air has colour, weight, and mass, and that painting can be a form of meteorology. He chose not to sign his canvas The Weight of Sky, a statement about collective authorship and the limits of individual ownership that has become one of the most discussed gestures in recent African contemporary art.`,
    exhibitions: [
      { year: '2022', location: 'Lagos', title: 'Atmosphere — Craft Space Gallery' },
      { year: '2021', location: 'London', title: 'African Contemporary — Tate Modern' },
      { year: '2019', location: 'Paris', title: 'Chromatic — Galerie Templon' },
    ],
    museumReps: [
      { city: 'Lagos', country: 'NG', museum: 'Nike Art Gallery' },
      { city: 'London', country: 'UK', museum: 'Tate Modern' },
      { city: 'Paris', country: 'FR', museum: 'Centre Pompidou' },
    ],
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
    name: 'Elias Vant',
    role: 'Chief Archivist',
    bio: 'Directs the macro-strategy of the 2024 acquisition programme.',
    portrait: { id: 1, url: 'https://picsum.photos/seed/team001/600/700', alternativeText: 'Elias Vant' },
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Provenance',
    bio: 'Verifies the authenticity and historical trail of every incoming acquisition.',
    portrait: { id: 2, url: 'https://picsum.photos/seed/team002/600/700', alternativeText: 'Sarah Chen' },
  },
  {
    name: 'Marcus Thorne',
    role: 'Director of Preservation',
    bio: 'Maintains the physical and archival integrity of the collection.',
    portrait: { id: 3, url: 'https://picsum.photos/seed/team003/600/700', alternativeText: 'Marcus Thorne' },
  },
]

export const mockProcessSteps: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Identification',
    description: 'Rigorous curation. We scour global networks to locate cultural artifacts that define epochs, regardless of medium or origin.',
    dark: false,
  },
  {
    stepNumber: '02',
    title: 'Acquisition',
    description: 'Securing provenance. We transition cultural assets from precarious private hands into institutional stability.',
    image: { id: 10, url: 'https://picsum.photos/seed/process-acq/1200/800', alternativeText: 'Archival acquisition' },
    dark: true,
  },
  {
    stepNumber: '03',
    title: 'Preservation',
    description: 'Immutable storage. Utilising physical climate control and meticulous archival practice to guarantee longevity.',
    image: { id: 11, url: 'https://picsum.photos/seed/process-pres/1200/800', alternativeText: 'Digital preservation infrastructure' },
    dark: false,
  },
]

export const mockAboutPage: ContentPage = {
  title: 'Preserving the Authority of Design.',
  intro:
    'We are active stewards, continuously identifying, acquiring, and securing cultural artifacts of profound significance for the generations to come.',
  body: 'Eagle Commonwealth was founded in 2012 by a small group of collectors, archivists, and civic philanthropists who shared a single conviction: that art belongs to the public record, not the private vault.\n\nWhat began as an informal lending agreement among friends — a modest exchange of works between households and civic spaces — has grown into one of the most deliberate institutional collection programmes operating today. We have never sold a work. We do not deaccession for profit. Every acquisition is treated as a permanent commitment to the cultural commons.\n\nOur approach to stewardship is grounded in the belief that a collection\'s value is measured not by its appraisal price, but by how many minds it changes, how many rooms it improves, how many children see something they have never seen before.',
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
  title: 'The Eagle Commonwealth Mandate',
  intro: 'Collectors who choose the Commonwealth choose immortality for their acquisitions. While the market fluctuates and auctions disperse legacies, our institution ensures that your eye and your dedication to the arts remain a permanent part of the cultural record.',
  body: 'In an era where cultural artifacts are increasingly treated as volatile financial instruments, the Eagle Commonwealth stands as a bulwark against the privatisation of history. We ask a fundamental question: Should the shared triumphs and tragedies of our species be locked in the climate-controlled vaults of high-net-worth individuals, or should they be held in trust for the public?\n\nTo us, "Access" is not a digital placeholder or a low-resolution scan. It is the radical commitment to the physical and intellectual availability of every object in our collection. We do not sell. We do not deaccession for profit. We steward.',
  tickerItems: [
    '247 Works Preserved',
    '34 Institutional Placements',
    '18 Nations Represented',
    '100% Public Access',
    'Est. 2012',
    'No Private Sales. Ever.',
  ],
  heroBadge: 'Public Mandate 01-A',
  heroHeadlinePart1: 'Art Belongs',
  heroHeadlinePart2: 'to the',
  heroHeadlineAccent: 'Public.',
  heroSubtitle: 'We are dismantling the traditional gatekeeping of cultural heritage. Our mission is to decentralize cultural capital, placing world-class masterworks where they can inspire every citizen — not just the few.',
  heroPrimaryBtnLabel: 'Request a Placement',
  heroPrimaryBtnHref: '/charities',
  heroSecondaryBtnLabel: 'View Archive',
  heroSecondaryBtnHref: '/artists',
  heroCardLabel: 'Eagle Commonwealth\nTrust Authority',
  heroWorksCount: '247',
  heroPlacementsCount: '34',
  caseSectionLabel: 'Our Position · 2024',
  caseTitle: 'What does art access mean to us?',
  blockquote: 'Art is not an asset class; it is a shared language.',
  blockquoteAuthor: 'Curatorial Thesis, 2024',
  valueCards: [
    {
      number: '01',
      title: 'Cultural Equity',
      description: 'Ensuring representation of suppressed histories and marginalized perspectives within the canon.',
    },
    {
      number: '02',
      title: 'Archival Integrity',
      description: 'Scientific preservation techniques paired with meticulous provenance research.',
    },
    {
      number: '03',
      title: 'Decentralised Access',
      description: 'Moving beyond physical walls through lending programmes and global digital archives.',
    },
    {
      number: '04',
      title: 'Scholarly Dedication',
      description: 'Funding independent research that challenges traditional art historical narratives.',
      dark: true,
    },
  ],
  correspondence: "Eagle Commonwealth is more than a building; it is a promise. It is the promise that the beauty and intellect of our predecessors will be here for your children's children. We do not hold these items; we serve them. We invite you to join us in this radical act of preservation.",
  correspondenceAuthor: 'The Curatorial Board',
  correspondenceYear: '2024',
}

export const mockNewsPage: NewsPage = {
  featuredLabel: 'Featured Editorial',
  newsletterBadge: 'Communications',
  newsletterTitle: 'Subscribe to the Commonwealth Journal',
  newsletterSubtitle: 'Weekly insights into the intersection of heritage, art, and the future of institutional curation.',
  newsletterBtnLabel: 'Join Dispatch',
}

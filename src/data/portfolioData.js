export const SITE = {
  brand: 'Mvslframe',
  email: 'mvslframe.12110626@gmail.com',
  year: 2026,
};

export const NAV_LINKS = [
  { label: 'Get Started', href: '#gate' },
  { label: 'Start a project', href: '#story', hasDot: true },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
  { label: 'Process', href: '#stage2', stageP: '0.74' },
  { label: 'Archive', href: '#archive' },
];

export const CLIENTS = [
  { name: 'Karsa Labs', handle: '@karsalabs' },
  { name: 'Nara Co', handle: '@nara.co' },
  { name: 'Solis Co', handle: '@solisco' },
  { name: 'Verge Media', handle: '@vergemedia' },
  { name: 'Kala Studio', handle: '@kalastudio' },
  { name: 'Lumen Works', handle: '@lumenworks' },
];

export const ARCHIVE_ITEMS = [
  {
    id: 'dot-matrix',
    shortLabel: 'Dot',
    name: 'Dot Matrix',
    category: 'Pattern study',
    tone: 'var(--purple)',
    image: '/assets/c3.webp',
    description: 'Repetitive geometric studies reduced to their simplest forms.',
    chips: ['Pixel', 'Poster', 'Study'],
  },
  {
    id: 'chroma-wave',
    shortLabel: 'Wave',
    name: 'Chroma Wave',
    category: 'Color study',
    tone: 'var(--mint)',
    image: '/assets/c4.webp',
    description: 'Chromatic gradients traced across folded paper.',
    chips: ['Gradient', 'Print', 'Study'],
  },
  {
    id: 'ribbon-study',
    shortLabel: 'Ribbon',
    name: 'Ribbon Study',
    category: '3D study',
    tone: 'var(--orange)',
    image: '/assets/c5.webp',
    description: 'Ribbon forms folded in space and light.',
    chips: ['Ribbon', 'Print', '3D'],
  },
  {
    id: 'parrot-club',
    shortLabel: 'Parrot',
    name: 'Parrot Club',
    category: 'Illustration',
    tone: 'var(--lime)',
    image: '/assets/c6.webp',
    description: 'Layered illustration studies on motion and pattern.',
    chips: ['Illustration', 'Poster', 'Motion'],
  },
  {
    id: 'soft-nap',
    shortLabel: 'Nap',
    name: 'Soft Nap',
    category: 'Photography',
    tone: 'var(--blue)',
    image: '/assets/a4.webp',
    description: 'Soft photographic studies of rest and texture.',
    chips: ['Photography', 'Print', 'Soft'],
  },
  {
    id: 'cloud-form',
    shortLabel: 'Cloud',
    name: 'Cloud Form',
    category: '3D study',
    tone: 'var(--purple)',
    image: '/assets/b5.webp',
    description: 'Cloud-like volumes rendered from simple primitives.',
    chips: ['Cloud', 'Print', '3D'],
  },
  {
    id: 'straw-hat',
    shortLabel: 'Hat',
    name: 'Straw Hat',
    category: 'Editorial',
    tone: 'var(--orange)',
    image: '/assets/a6.webp',
    description: 'Editorial studies of a single everyday object.',
    chips: ['Editorial', 'Poster', 'Object'],
  },
  {
    id: 'green-lawn',
    shortLabel: 'Lawn',
    name: 'Green Lawn',
    category: 'Photography',
    tone: 'var(--mint)',
    image: '/assets/b2.webp',
    description: 'Lawn studies captured from above and below.',
    chips: ['Photography', 'Print', 'Lawn'],
  },
];

export const PRICING_PLANS = [
  { id: 'monthly', label: 'Monthly', price: '9', suffix: '.9k', note: 'One product, one month', cls: 'ea-p1' },
  { id: 'quarterly', label: 'Quarterly', price: '12', suffix: '.9k', note: 'Regular monthly payment', cls: 'ea-p2', popular: true },
  { id: 'annually', label: 'Annually', price: '19', suffix: '.9k', note: 'A standing design partner', cls: 'ea-p3' },
];

export const FOOTER_COLUMNS = [
  {
    social: { label: 'LinkedIn', href: 'https://linkedin.com' },
    title: 'Work',
    links: [
      { label: 'Selected work', href: '#work' },
      { label: 'Case study', href: '#gate' },
      { label: 'Projects', href: '#story' },
      { label: 'Archive', href: '#archive' },
      { label: 'Featured portrait', href: '#stage3' },
    ],
  },
  {
    social: { label: 'X', href: 'https://x.com' },
    title: 'Studio',
    links: [
      { label: 'Process', href: '#stage2' },
      { label: 'Clients', href: '#bands' },
      { label: 'Engagements', href: '#pricing' },
      { label: 'Availability', href: '#limeSec' },
      { label: 'Start a project', href: 'mailto:mvslframe.12110626@gmail.com' },
    ],
  },
  {
    social: { label: 'YouTube', href: 'https://youtube.com' },
    title: 'Mvslframe',
    links: [
      { label: 'Overview', href: '#eaRoot' },
      { label: 'Storytelling', href: '#story' },
      { label: 'Posters & lab', href: '#archive' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Contact', href: 'mailto:mvslframe.12110626@gmail.com' },
    ],
  },
  {
    social: { label: 'Instagram', href: 'https://instagram.com' },
    title: 'Legal',
    links: [
      { label: 'Terms of service', href: '#eaRoot' },
      { label: 'Privacy policy', href: '#eaRoot' },
      { label: 'Cookie policy', href: '#eaRoot' },
      { label: 'Colophon', href: '#eaRoot' },
      { label: 'Direct email', href: 'mailto:mvslframe.12110626@gmail.com' },
    ],
  },
];

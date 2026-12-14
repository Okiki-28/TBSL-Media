// Site-wide settings. Change names, links and copy here rather than in pages.

export const SITE = {
  name: 'TBSL Media',
  title: 'TBSL Media — The Beautiful Side of Life, for the Family',
  tagline: 'The Beautiful Side of Life',
  sub: 'for the family',
  description:
    'TBSL Media — The Beautiful Side of Life, for the family. Inspiring stories, real conversations, original films and ideas that inspire change.',
  // TODO: replace with the real contact address
  email: 'hello@tbslmedia.com',
};

export const NAV = [
  { label: 'Blog', href: '/blog/' },
  { label: 'Watch', href: '/#watch' },
  { label: 'About', href: '/#about' },
  { label: 'Newsletter', href: '/#newsletter' },
];

export const BLOG = {
  title: 'Stories, reflections and ideas worth <em>sharing.</em>',
  intro:
    'Everything we write, in one place: little joys and encouragement, real people’s stories, and thoughtful pieces on the issues shaping our families and communities.',
};

/** Every post has exactly one category. Categories and tags each get a page at /blog/tag/<id>/. */
export const CATEGORIES = {
  'the-beautiful-side': {
    label: 'The Beautiful Side',
    title: 'Look a little <em>closer.</em>',
    intro:
      'Little joys, remarkable victories, meaningful relationships and the everyday moments that make life worth living — seen through a lens of hope, gratitude and possibility.',
    art: 'sun',
  },
  'life-unfiltered': {
    label: 'Life Unfiltered',
    title: 'Real people. Real stories. Real&nbsp;<em>conversations.</em>',
    intro:
      'No pretence. No perfect lives. Honest conversations, remarkable journeys and the extraordinary strength of ordinary people.',
    art: 'talk',
  },
  editorial: {
    label: 'The Editorial',
    title: 'Ideas that challenge. Words that inspire&nbsp;<em>change.</em>',
    intro:
      'We write to question, to educate and to explore practical solutions to the issues shaping our families and communities.',
    art: 'film',
  },
} as const;

export type CategoryId = keyof typeof CATEGORIES;
export const CATEGORY_IDS = Object.keys(CATEGORIES) as [CategoryId, ...CategoryId[]];

/** Finer tags a post can carry, grouped by the category they usually go with. */
export const TAGS = {
  // The Beautiful Side
  'little-joys': 'Little Joys',
  relationships: 'Family & Relationships',
  wellbeing: 'Wellbeing',
  'personal-growth': 'Personal Growth',
  // Life Unfiltered
  conversations: 'Conversations',
  resilience: 'Resilience',
  perspectives: 'Perspectives',
  // The Editorial
  'family-life': 'Family Life',
  education: 'Education',
  'youth-development': 'Youth Development',
  leadership: 'Leadership',
  'social-responsibility': 'Social Responsibility',
  inequality: 'Inequality',
  'community-wellbeing': 'Community Wellbeing',
  'around-the-world': 'Stories From Around the World',
} as const;

export type TagId = keyof typeof TAGS;
export const TAG_IDS = Object.keys(TAGS) as [TagId, ...TagId[]];

/** Label for any category or tag id. */
export const tagLabel = (id: CategoryId | TagId) => (id in CATEGORIES ? CATEGORIES[id as CategoryId].label : TAGS[id as TagId]);

/** Which tags are listed under each category on the blog. */
export const CATEGORY_TAGS: Record<CategoryId, TagId[]> = {
  'the-beautiful-side': ['little-joys', 'relationships', 'wellbeing', 'personal-growth'],
  'life-unfiltered': ['conversations', 'resilience', 'perspectives'],
  editorial: [
    'family-life', 'education', 'youth-development', 'leadership',
    'social-responsibility', 'inequality', 'community-wellbeing', 'around-the-world',
  ],
};

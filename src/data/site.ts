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
  { label: 'The Beautiful Side', href: '/the-beautiful-side/' },
  { label: 'Life Unfiltered', href: '/life-unfiltered/' },
  { label: 'Watch', href: '/#watch' },
  { label: 'The Editorial', href: '/editorial/' },
  { label: 'About', href: '/#about' },
];

/** Every post belongs to one section; the section is the first part of its URL. */
export const SECTIONS = {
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

export type SectionId = keyof typeof SECTIONS;
export const SECTION_IDS = Object.keys(SECTIONS) as [SectionId, ...SectionId[]];

/** Topics a post can be tagged with. Each gets a page at /topics/<id>/. */
export const TOPICS = {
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

export type TopicId = keyof typeof TOPICS;
export const TOPIC_IDS = Object.keys(TOPICS) as [TopicId, ...TopicId[]];

/** Which topics are offered as filters on each section's page. */
export const SECTION_TOPICS: Record<SectionId, TopicId[]> = {
  'the-beautiful-side': ['little-joys', 'relationships', 'wellbeing', 'personal-growth'],
  'life-unfiltered': ['conversations', 'resilience', 'perspectives'],
  editorial: [
    'family-life', 'education', 'youth-development', 'leadership',
    'social-responsibility', 'inequality', 'community-wellbeing', 'around-the-world',
  ],
};

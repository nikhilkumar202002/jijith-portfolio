import {
  Clapperboard,
  Megaphone,
  Palette,
  PenTool,
  Presentation,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  slug: string
  title: string
  description: string
  summary: string
  details: string
  deliverables: string[]
  tools: string[]
  href: string
  icon: LucideIcon
}

const service = (s: Omit<Service, 'href'>): Service => ({ ...s, href: `/services#${s.slug}` })

export const services: Service[] = [
  service({
    slug: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Visually compelling designs for brands, marketing campaigns, print materials and digital platforms.',
    summary: 'Designs for brands, campaigns, print and digital.',
    details:
      'Every layout starts with the message and the audience. Using strong typography, colour and composition, I create visuals that stay on brand and stand out, whether they end up on a billboard, a website or a phone screen.',
    deliverables: [
      'Posters & flyers',
      'Advertisements',
      'Banners & hoardings',
      'Web & app graphics',
      'Infographics',
      'Print-ready artwork',
    ],
    tools: ['Photoshop', 'Illustrator', 'CorelDRAW'],
    icon: PenTool,
  }),
  service({
    slug: 'motion-graphics',
    title: 'Motion Graphics',
    description:
      'Dynamic animations, kinetic typography and engaging visual content that bring ideas to life.',
    summary: 'Animations and kinetic typography that bring ideas to life.',
    details:
      'Motion turns a static idea into something people stop scrolling for. I design and animate 2D graphics, logos and type with carefully crafted timing and easing, so every movement supports the story.',
    deliverables: [
      'Logo animations',
      'Kinetic typography',
      '2D animated explainers',
      'Animated ads & promos',
      'Title & lower-third packs',
      'Animated social content',
    ],
    tools: ['After Effects', 'Illustrator', 'Premiere Pro'],
    icon: Sparkles,
  }),
  service({
    slug: 'video-editing',
    title: 'Video Editing',
    description:
      'Professionally edited promotional videos, corporate content and short-form videos with engaging storytelling.',
    summary: 'Promos, corporate content and short-form videos.',
    details:
      'Good editing is invisible: it shapes pacing, emotion and clarity. From raw footage to final export, I handle the cut, colour, sound and graphics to deliver videos that hold attention from the first second.',
    deliverables: [
      'Promotional videos',
      'Corporate films',
      'Reels & short-form edits',
      'Event highlights',
      'Colour correction',
      'Subtitles & captions',
    ],
    tools: ['Premiere Pro', 'After Effects'],
    icon: Clapperboard,
  }),
  service({
    slug: 'social-media-creatives',
    title: 'Social Media Creatives',
    description:
      'Attention-grabbing posts, reels, stories and campaign visuals designed for digital audiences.',
    summary: 'Posts, reels, stories and campaign visuals.',
    details:
      'Social platforms reward content that is quick to read and easy to remember. I create consistent, platform-ready creatives, static and animated, that keep your feed on brand and your campaigns performing.',
    deliverables: [
      'Feed posts & carousels',
      'Reels & stories',
      'Campaign creatives',
      'Ad creatives',
      'Festive & topical posts',
      'Content templates',
    ],
    tools: ['Photoshop', 'After Effects', 'Premiere Pro'],
    icon: Megaphone,
  }),
  service({
    slug: 'brand-marketing-design',
    title: 'Brand & Marketing Design',
    description:
      'Consistent visual communication through brand assets, brochures, catalogues, packaging and promotional materials.',
    summary: 'Brand assets, brochures, catalogues and packaging.',
    details:
      'A strong brand looks the same everywhere it appears. I design identities and the marketing material around them, keeping colours, type and tone consistent from the logo to the product box.',
    deliverables: [
      'Logo & brand identity',
      'Brand guidelines',
      'Brochures & catalogues',
      'Product packaging',
      'Stationery',
      'Promotional materials',
    ],
    tools: ['Illustrator', 'CorelDRAW', 'Photoshop'],
    icon: Palette,
  }),
  service({
    slug: 'presentation-design',
    title: 'Presentation Design',
    description:
      'Professional corporate presentations that simplify information and communicate ideas through effective visuals.',
    summary: 'Corporate decks that make ideas clear.',
    details:
      'A good deck makes complex information easy to follow. I structure content, design clear slides and visualise data so your message lands, whether you are pitching investors or presenting to a team.',
    deliverables: [
      'Corporate decks',
      'Pitch decks',
      'Sales presentations',
      'Data visualisation',
      'Slide templates',
      'Animated presentations',
    ],
    tools: ['Illustrator', 'Photoshop', 'After Effects'],
    icon: Presentation,
  }),
]

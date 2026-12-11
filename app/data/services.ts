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
  title: string
  description: string
  /** Short line used in the header mega menu. */
  summary: string
  href: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    title: 'Graphic Design',
    description:
      'Visually compelling designs for brands, marketing campaigns, print materials and digital platforms.',
    summary: 'Designs for brands, campaigns, print and digital.',
    href: '#services',
    icon: PenTool,
  },
  {
    title: 'Motion Graphics',
    description:
      'Dynamic animations, kinetic typography and engaging visual content that bring ideas to life.',
    summary: 'Animations and kinetic typography that bring ideas to life.',
    href: '#services',
    icon: Sparkles,
  },
  {
    title: 'Video Editing',
    description:
      'Professionally edited promotional videos, corporate content and short-form videos with engaging storytelling.',
    summary: 'Promos, corporate content and short-form videos.',
    href: '#services',
    icon: Clapperboard,
  },
  {
    title: 'Social Media Creatives',
    description:
      'Attention-grabbing posts, reels, stories and campaign visuals designed for digital audiences.',
    summary: 'Posts, reels, stories and campaign visuals.',
    href: '#services',
    icon: Megaphone,
  },
  {
    title: 'Brand & Marketing Design',
    description:
      'Consistent visual communication through brand assets, brochures, catalogues, packaging and promotional materials.',
    summary: 'Brand assets, brochures, catalogues and packaging.',
    href: '#services',
    icon: Palette,
  },
  {
    title: 'Presentation Design',
    description:
      'Professional corporate presentations that simplify information and communicate ideas through effective visuals.',
    summary: 'Corporate decks that make ideas clear.',
    href: '#services',
    icon: Presentation,
  },
]

import {
  Box,
  Clapperboard,
  Layers,
  Megaphone,
  MonitorPlay,
  Palette,
  PenTool,
  Presentation,
  Sparkles,
  WandSparkles,
  type LucideIcon,
} from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  'motion-graphics': Sparkles,
  'video-editing': Clapperboard,
  'graphic-design': PenTool,
  'branding-visual-identity': Palette,
  'brand-marketing-design': Palette,
  '3d-design-animation': Box,
  'visual-effects-compositing': WandSparkles,
  'digital-advertising-creatives': Megaphone,
  'social-media-creatives': Megaphone,
  'multimedia-design': MonitorPlay,
  'presentation-design': Presentation,
}

export const serviceIcon = (slug: string): LucideIcon => icons[slug] ?? Layers

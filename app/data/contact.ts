import { Mail } from 'lucide-react'
import { FaBehance, FaLinkedinIn } from 'react-icons/fa6'

export const CONTACT_EMAIL = 'hello@example.com'

export const socialLinks = [
  { label: 'Behance', href: 'https://www.behance.net/jijithnair', icon: FaBehance },
  { label: 'Email', href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FaLinkedinIn },
]

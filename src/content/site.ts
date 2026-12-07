export const tagline =
  'JevisLab builds practical software, digital products, and intelligent systems for businesses and institutions.'

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Studio', href: '#studio' },
  { label: 'Process', href: '#process' },
  { label: 'Products', href: '#products' },
]

export const contactLink: NavLink = { label: 'Contact', href: '#contact' }

export const footerLinks: NavLink[] = [...navLinks, contactLink]

export const footerMeta = {
  copyright: '© 2026 JevisLab',
  location: 'Accra, Ghana',
}

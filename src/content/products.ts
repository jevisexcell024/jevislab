export type ProductStatus = 'In development' | 'Concept' | 'Client work'

export interface Product {
  name: string
  status: ProductStatus
  description: string
}

export const productsIntro = {
  eyebrow: 'Products and projects',
  heading: 'What we are building',
  statusNote: 'Status as of October 2026. Concepts are not available yet.',
}

export const featuredProduct = {
  name: 'Oriole',
  status: 'In development' as ProductStatus,
  description: 'Exams, assessments, and proctoring for institutions.',
  features: [
    'Exam scheduling',
    'Timed submissions',
    'Proctoring events',
    'Results and analytics',
    'Question banks',
    'Admin dashboards',
  ],
  cta: { label: 'Open Oriole', href: 'https://oriole.jevislab.com/login' },
}

export const products: Product[] = [
  {
    name: 'School attendance and management',
    status: 'Concept',
    description: 'Student records, attendance, meals, and school-wide dashboards.',
  },
  {
    name: 'Orangutan',
    status: 'Concept',
    description: 'A link shortener with branded links, custom domains, and QR codes.',
  },
  {
    name: 'Secure content platform',
    status: 'Concept',
    description: 'Controlled access to documents, videos, and learning content.',
  },
  {
    name: 'Marketplaces and e-commerce',
    status: 'Client work',
    description: 'WordPress and WooCommerce multi-vendor builds.',
  },
]

import {
  Bot,
  Building2,
  CodeXml,
  LayoutTemplate,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

export interface Service {
  title: string
  icon: LucideIcon
  items: string[]
}

export const servicesIntro = {
  eyebrow: 'Services',
  heading: 'What JevisLab does',
  text: 'AI is one capability among many here. We use it where it solves a real problem.',
}

export const services: Service[] = [
  {
    title: 'Software and web development',
    icon: CodeXml,    items: [
      'Business websites and web applications',
      'SaaS platforms and custom business applications',
      'APIs and third-party integrations',
      'Admin panels and operational dashboards',
    ],
  },
  {
    title: 'Business and institutional systems',
    icon: Building2,    items: [
      'School and education management systems',
      'Assessment and examination platforms',
      'E-commerce and multi-vendor marketplaces',
      'Workflow, request-management, and reporting systems',
    ],
  },
  {
    title: 'AI and automation',
    icon: Bot,    items: [
      'AI agents and AI-powered business tools',
      'AI and API integrations',
      'Workflow automation',
      'Custom tools that reduce repetitive work',
    ],
  },
  {
    title: 'UI/UX and product design',
    icon: LayoutTemplate,    items: [
      'Product discovery and requirements',
      'User flows, wireframes, and prototypes',
      'Design systems and component libraries',
      'Accessibility and usability improvements',
    ],
  },
  {
    title: 'Testing, research, and engineering',
    icon: ShieldCheck,    items: [
      'Proofs of concept and technical experiments',
      'Functional and regression testing',
      'Performance and reliability improvements',
      'Security-conscious engineering and documentation',
    ],
  },
  {
    title: 'Deployment and ongoing support',
    icon: Server,    items: [
      'Deployment, configuration, and integration setup',
      'Monitoring and troubleshooting',
      'Maintenance, updates, and performance tuning',
      'Backup and recovery planning',
    ],
  },
]

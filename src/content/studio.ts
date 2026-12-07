export interface StudioArea {
  title: string
  text: string
}

export const studioIntro = {
  eyebrow: 'The studio',
  heading: 'Four areas, one studio',
  text: 'Four disciplines under one roof, each making the others stronger.',
  closing:
    'Client work shows which problems keep coming up. When a reusable product could solve one, we check that the need is real before we build it.',
}

export const studioAreas: StudioArea[] = [
  {
    title: 'The Lab',
    text: 'Research ideas, test assumptions, explore technologies, and validate potential solutions.',
  },
  {
    title: 'The Engineering Studio',
    text: 'Design and build dependable websites, applications, APIs, integrations, and business systems.',
  },
  {
    title: 'The Product Studio',
    text: 'Develop and improve our own products, built to be offered to many customers.',
  },
  {
    title: 'Systems and AI',
    text: 'Connect systems, automate workflows, and apply AI where it solves a real problem.',
  },
]

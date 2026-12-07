export type PortraitVariant = 'engineer' | 'designer' | 'tester'

export interface TeamRole {
  role: string
  focus: string
  portrait: PortraitVariant
  /** Optional photo, e.g. '/team/engineering.jpg' placed in /public. Replaces the illustrated portrait. */
  image?: string
}

export interface TeamNote {
  title?: string
  text: string
}

export const teamIntro = {
  heading: 'Build a team around the problem.',
  text: 'Bring in the people the project needs, for as long as it needs them. One studio, one way of working, from the first idea to ongoing support.',
  cta: { label: 'Talk to the team', href: '#contact' },
}

export const teamRoles: Record<'engineering' | 'design' | 'testing', TeamRole> = {
  engineering: { role: 'Engineering', focus: 'Web, APIs, integrations', portrait: 'engineer' },
  design: { role: 'Design', focus: 'Flows and prototypes', portrait: 'designer' },
  testing: { role: 'Testing', focus: 'Quality and security', portrait: 'tester' },
}

export const teamNotes: Record<'adaptable' | 'studio' | 'scope', TeamNote> = {
  adaptable: {
    title: 'Fits the work',
    text: 'Start with the roles the project needs, and adjust as the work changes.',
  },
  studio: {
    title: 'One studio',
    text: 'Engineering, design, testing, and operations work together, so nothing is lost between handovers.',
  },
  scope: {
    text: 'Scope, assumptions, and limitations are written down before the work starts.',
  },
}

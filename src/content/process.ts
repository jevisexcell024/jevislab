export interface ProcessStage {
  number: string
  title: string
  text: string
}

export const processIntro = {
  eyebrow: 'How a project runs',
  heading: 'Eight stages, and the work continues after launch',
  text: 'After Improve, the cycle starts again at Discover.',
}

export const processStages: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    text: 'Understand the users, the problem, the constraints, and the outcome that matters.',
  },
  {
    number: '02',
    title: 'Define',
    text: 'Document requirements, scope, acceptance criteria, and priorities.',
  },
  {
    number: '03',
    title: 'Design',
    text: 'Plan the user experience, the interface, and the technical architecture.',
  },
  {
    number: '04',
    title: 'Build',
    text: 'Implement the solution with the technology that fits the project.',
  },
  {
    number: '05',
    title: 'Test',
    text: 'Check functionality, accessibility, security, performance, and reliability.',
  },
  {
    number: '06',
    title: 'Deploy',
    text: 'Release the solution into its intended environment.',
  },
  {
    number: '07',
    title: 'Operate',
    text: 'Monitor the application and respond to issues.',
  },
  {
    number: '08',
    title: 'Improve',
    text: 'Use feedback and evidence to refine the system.',
  },
]

export const commitments = {
  eyebrow: 'What we hold ourselves to',
  items: [
    'Maintainable, understandable code',
    'Secure authentication and authorization',
    'Proper validation and error handling',
    'Backup and recovery planning',
    'Clear deployment and rollback procedures',
    'Transparent scope, assumptions, and limitations',
  ],
}

import type { GlobalConfig } from 'payload'

export const HowItWorks: GlobalConfig = {
  slug: 'how-it-works',
  admin: { group: 'Landing Page' },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'From video to gist in three taps',
    },
    {
      name: 'subheading',
      type: 'textarea',
    },
    {
      name: 'steps',
      type: 'array',
      minRows: 1,
      maxRows: 5,
      labels: { singular: 'Step', plural: 'Steps' },
      fields: [
        { name: 'emoji', type: 'text', defaultValue: '🎬' },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
}

import type { GlobalConfig } from 'payload'

export const Hero: GlobalConfig = {
  slug: 'hero',
  admin: { group: 'Landing Page' },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'badge',
      type: 'text',
      admin: { description: 'Small pill above the headline, e.g. "Now in early access".' },
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'highlight',
      type: 'text',
      admin: {
        description: 'A word/phrase inside the headline to color-highlight (must appear in the headline).',
      },
    },
    {
      name: 'subheadline',
      type: 'textarea',
      required: true,
    },
    {
      type: 'row',
      fields: [
        { name: 'primaryCtaLabel', type: 'text', admin: { width: '50%' }, defaultValue: 'Try it free' },
        { name: 'primaryCtaHref', type: 'text', admin: { width: '50%' }, defaultValue: '#waitlist' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'secondaryCtaLabel', type: 'text', admin: { width: '50%' }, defaultValue: 'See it in action' },
        { name: 'secondaryCtaHref', type: 'text', admin: { width: '50%' }, defaultValue: '#demo' },
      ],
    },
  ],
}

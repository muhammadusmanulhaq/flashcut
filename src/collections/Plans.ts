import type { CollectionConfig } from 'payload'

// A pricing tier shown in the pricing section.
export const Plans: CollectionConfig = {
  slug: 'plans',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'priceMonthly', 'highlighted', 'order'],
    group: 'Landing Page',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      admin: { description: 'Short line under the plan name.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'priceMonthly',
          type: 'number',
          required: true,
          admin: { width: '50%', description: 'Monthly price in USD. Use 0 for Free.' },
        },
        {
          name: 'priceYearly',
          type: 'number',
          admin: {
            width: '50%',
            description: 'Per-month price when billed yearly (usually discounted).',
          },
        },
      ],
    },
    {
      name: 'highlighted',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Mark as the "most popular" plan.' },
    },
    {
      name: 'ctaLabel',
      type: 'text',
      defaultValue: 'Get started',
    },
    {
      name: 'features',
      type: 'array',
      labels: { singular: 'Feature', plural: 'Features' },
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
  ],
}

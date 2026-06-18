import type { CollectionConfig } from 'payload'

// Waitlist / early-access email captures from the landing page.
export const Signups: CollectionConfig = {
  slug: 'signups',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'source', 'createdAt'],
    group: 'Leads',
  },
  access: {
    // Anyone can submit the form; only authenticated admins can read/manage.
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
    },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'waitlist',
      options: [
        { label: 'Waitlist', value: 'waitlist' },
        { label: 'Demo', value: 'demo' },
        { label: 'Footer', value: 'footer' },
      ],
    },
  ],
}

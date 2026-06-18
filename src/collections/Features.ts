import type { CollectionConfig } from 'payload'

// A feature card in the "what FlashCut does" bento grid.
export const Features: CollectionConfig = {
  slug: 'features',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'emoji', 'order'],
    group: 'Landing Page',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'emoji',
      type: 'text',
      admin: { description: 'A single emoji used as the card icon, e.g. ⚡️ 🎬 ✂️' },
      defaultValue: '✨',
    },
    {
      name: 'span',
      type: 'select',
      defaultValue: 'normal',
      admin: { description: 'How wide this card is in the bento grid.' },
      options: [
        { label: 'Normal (1 column)', value: 'normal' },
        { label: 'Wide (2 columns)', value: 'wide' },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { description: 'Lower numbers appear first.' },
    },
  ],
}

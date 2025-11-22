import { CollectionConfig } from 'payload'

const Podcasts: CollectionConfig = {
  slug: 'podcasts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'description', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Description',
    },
    {
      name: 'guest',
      type: 'text',
      required: false,
      label: 'Guest Name',
    },
    {
      name: 'duration',
      type: 'text',
      required: false,
      label: 'Duration (e.g., "42 min")',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Podcast Image',
    },
    {
      name: 'links',
      type: 'group',
      label: 'Podcast Links',
      fields: [
        {
          name: 'youtube',
          type: 'text',
          label: 'YouTube URL',
          required: false,
        },
        {
          name: 'spotify',
          type: 'text',
          label: 'Spotify URL',
          required: false,
        },
        {
          name: 'facebook',
          type: 'text',
          label: 'Facebook URL',
          required: false,
        },
      ],
    },
  ],
}

export default Podcasts

export const contactPageNG = {
  name: 'contactPageNG',
  title: 'Contact Page (NG)',
  type: 'document',
  fields: [
    {
      name: 'heroSection',
      title: 'Hero Section',
      type: 'object',
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'CONTACT US',
          validation: Rule => Rule.required(),
        },
      ],
    },
    {
      name: 'nigeriaSection',
      title: 'Nigeria Section',
      type: 'object',
      fields: [
        {
          name: 'informationList',
          title: 'Information List',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: Rule => Rule.required(),
                },
                {
                  name: 'text',
                  title: 'Text',
                  type: 'text',
                  validation: Rule => Rule.required(),
                },
              ],
            },
          ],
          validation: Rule => Rule.min(1).required(),
        },
      ],
    },
  
    {
      name: 'googleMapInfo',
      title: 'Google Map Info',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'location',
              title: 'Location Name',
              type: 'string',
              validation: Rule => Rule.required(),
            },
            {
              name: 'embedLink',
              title: 'Google Map Embed Link',
              type: 'url',
              validation: Rule => Rule.required(),
            },
          ],
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Contact Page Content',
      };
    },
  },
};

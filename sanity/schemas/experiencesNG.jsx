export const experiencesNG = {
  name: 'experiences',
  title: 'Experiences Page (NG)',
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
          validation: Rule => Rule.required(),
        },
      ],
    },
    {
      name: 'categories',
      title: 'Experience Categories',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Category',
          fields: [
            {
              name: 'title',
              title: 'Category Title',
              type: 'string',
              validation: Rule => Rule.required(),
            },
            {
              name: 'cards',
              title: 'Cards',
              type: 'array',
              of: [
                {
                  type: 'object',
                  title: 'Card',
                  fields: [
                    {
                      name: 'image',
                      title: 'Image',
                      type: 'image',
                      options: {
                        hotspot: true,
                      },
                      validation: Rule => Rule.required(),
                    },
                    {
                      name: 'details',
                      title: 'Details',
                      type: 'array',
                      of: [{ type: 'block' }], // Rich Text Editor
                      validation: Rule => Rule.required(),
                    },
                  ],
                  preview: {
                    select: {
                      media: 'image',
                    },
                    prepare({ media }) {
                      return {
                        title: 'Card',
                        media,
                      };
                    },
                  },
                },
              ],
              validation: Rule => Rule.min(1).required(),
            },
          ],
          preview: {
            select: {
              title: 'title',
            },
          },
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Experiences Page Content',
      };
    },
  },
};

export const boardOfDirectors = {
  name: 'boardOfDirectors',
  title: 'Board of Directors Page',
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
      name: 'directorsSection',
      title: 'Directors Section (Nigeria)',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Director',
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
              name: 'fullName',
              title: 'Full Name',
              type: 'string',
              validation: Rule => Rule.required(),
            },
            {
              name: 'designation',
              title: 'Designation',
              type: 'string',
              validation: Rule => Rule.required(),
            },
            {
              name: 'description1',
              title: 'Description 1',
              type: 'text',
              validation: Rule => Rule.required(),
            },
            {
              name: 'description2',
              title: 'Description 2',
              type: 'text',
              validation: Rule => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'fullName',
              subtitle: 'designation',
              media: 'image',
            },
          },
        },
      ],
      validation: Rule => Rule.min(1).required(),
    },
    {
      name: 'ugandaDirectorsSection',
      title: 'Directors Section (Uganda)',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Director',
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
              name: 'fullName',
              title: 'Full Name',
              type: 'string',
              validation: Rule => Rule.required(),
            },
            {
              name: 'designation',
              title: 'Designation',
              type: 'string',
              validation: Rule => Rule.required(),
            },
            {
              name: 'description1',
              title: 'Description 1',
              type: 'text',
              validation: Rule => Rule.required(),
            },
            {
              name: 'description2',
              title: 'Description 2',
              type: 'text',
              validation: Rule => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'fullName',
              subtitle: 'designation',
              media: 'image',
            },
          },
        },
      ],
      // validation: Rule => Rule.min(1).required(),
    },
  ],

  preview: {
    prepare() {
      return {
        title: 'Board of Directors Page Content',
      };
    },
  },
};

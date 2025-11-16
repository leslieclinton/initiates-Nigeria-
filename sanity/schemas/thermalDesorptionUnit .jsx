export const thermalDesorptionUnit = {
    name: 'thermalDesorptionUnit',
    title: 'Thermal Desorption Unit Page',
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
            validation: (Rule) => Rule.required(),
          },
        ],
      },
      {
        name: 'contentSection',
        title: 'Content Section',
        type: 'object',
        fields: [
          {
            name: 'heading',
            title: 'Heading',
            type: 'string',
            validation: (Rule) => Rule.required(),
          },
          {
            name: 'paragraph',
            title: 'Paragraph',
            type: 'text',
            validation: (Rule) => Rule.required(),
          },
          {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: {
              hotspot: true,
            },
          },
          {
            name: 'videoUrl',
            title: 'YouTube Video URL',
            type: 'url',
            validation: (Rule) =>
              Rule.uri({
                scheme: ['http', 'https'],
                allowRelative: false,
              }).regex(
                /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/,
                { name: 'YouTube URL' }
              ),
          },
          {
            name: 'listItems',
            title: 'List Items',
            type: 'array',
            of: [{ type: 'string' }],
            validation: (Rule) => Rule.required().min(1),
          },
          {
            name: 'extraList',
            title: 'Additional List with Title',
            type: 'object',
            fields: [
              {
                name: 'title',
                title: 'Title',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'items',
                title: 'Items',
                type: 'array',
                of: [{ type: 'string' }],
                validation: (Rule) => Rule.required().min(1),
              },
            ],
          },
        ],
      },
    ],
  
    preview: {
      prepare() {
        return {
          title: 'Thermal Desorption Unit Page Content',
        };
      },
    },
  };
  
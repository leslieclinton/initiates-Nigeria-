export const harzardousWasteIncineration = {
    name: 'harzardousWasteIncineration',
    title: 'Hazardous Waste Incineration Page',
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
        name: 'contentSection',
        title: 'Content Section',
        type: 'object',
        fields: [
          {
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: Rule => Rule.required(),
          },
          {
            name: 'paragraph',
            title: 'Paragraph',
            type: 'text',
            validation: Rule => Rule.required(),
          },
          {
            name: 'images',
            title: 'Image Slider',
            type: 'array',
            of: [
              {
                type: 'image',
                options: {
                  hotspot: true, // Allows cropping in the Sanity editor
                },
              },
            ],
            validation: Rule => Rule.min(1).required(),
          },
        ],
      },
    ],

    preview: {
        prepare() {
          return {
            title: 'Hazardous Waste Incineration Page Content'
          };
        }
      }
  };
  
export const eWaste = {
    name: 'eWaste',
    title: 'E-Waste Processing Services Page',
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
            title: 'Images Slide',
            type: 'array',
            of: [{ type: 'image' }],
            options: {
              hotspot: true,
            },
          },
        ],
      },
      {
        name: 'whatWeProcess',
        title: 'What We Process',
        type: 'object',
        fields: [
          {
            name: 'heading',
            title: 'Heading',
            type: 'string',
            validation: Rule => Rule.required(),
          },
          {
            name: 'items',
            title: 'List Items',
            type: 'array',
            of: [{ type: 'string' }],
            validation: Rule => Rule.min(1).error("At least one list item is required."),
          },
        ],
      },
    ],
    preview: {
        prepare() {
          return {
            title: 'E-Waste Processing Services Page Content'
          };
        }
      }
  };
  
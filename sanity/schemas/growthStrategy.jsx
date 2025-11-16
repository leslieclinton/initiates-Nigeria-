// schemas/growthStrategy.js
export const growthStrategy = {
    name: 'growthStrategy',
    type: 'document',
    title: 'Growth Strategy Page',
    fields: [
      {
        name: 'title',
        type: 'string',
        title: 'Page Title',
        description: 'The title of the page, displayed in the browser tab and in search results.',
      },
      {
        name: 'heroSection',
        type: 'object',
        title: 'Hero Section',
        fields: [
          {
            name: 'heading',
            type: 'string',
            title: 'Heading',
            description: 'The main heading for the hero section',
          },
        ],
      },
      {
        name: 'contentSection',
        type: 'object',
        title: 'Content Section',
        fields: [
          {
            name: 'heading',
            type: 'string',
            title: 'Heading',
            description: 'The heading for the content section',
          },
          {
            name: 'listItems',
            type: 'array',
            title: 'List Items',
            of: [{ type: 'string' }],
            description: 'Add items to the list for this section',
          },
          {
            name: 'paragraph',
            type: 'text',
            title: 'Paragraph Text',
            description: 'A paragraph of text to display in this section',
          },
          {
            name: 'image',
            type: 'image',
            title: 'Image',
            description: 'An image to display in the content section',
            options: {
              hotspot: true,
            },
          },
        ],
      },
    ],
    preview: {
      select: {
        title: 'title',
      },
      prepare(selection) {
        const { title } = selection;
        return {
          title: title || 'Growth Strategy Page Content',
        };
      },
    },
  };
  
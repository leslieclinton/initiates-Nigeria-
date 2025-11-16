// schemas/strategicAlliance.js
export const strategicAlliance = {
    name: 'strategicAlliance',
    type: 'document',
    title: 'Strategic Alliance Page',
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
            name: 'paragraph1',
            type: 'text',
            title: 'Paragraph Text',
            description: 'A paragraph of text for this section',
          },
          {
            name: 'paragraph2',
            type: 'text',
            title: 'Paragraph Text',
            description: 'A paragraph of text for this section',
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
          title: title || 'Strategic Alliance Page Content',
        };
      },
    },
  };
  
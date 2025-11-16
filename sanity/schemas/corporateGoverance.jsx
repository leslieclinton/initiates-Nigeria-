// schemas/corporateGoverance.js
export const corporateGoverance = {
    name: 'corporateGoverance',
    type: 'document',
    title: 'Corporate Governance Page',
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
        name: 'introSection',
        type: 'object',
        title: 'Intro Section',
        fields: [
          {
            name: 'paragraph1',
            type: 'text',
            title: 'Paragraph 1',
            description: 'First paragraph of the intro section',
          },
          {
            name: 'paragraph2',
            type: 'text',
            title: 'Paragraph 2',
            description: 'Second paragraph of the intro section',
          },
        ],
      },
      {
        name: 'boardCommitteesSection',
        type: 'object',
        title: 'Board Committees Section',
        fields: [
          {
            name: 'heading',
            type: 'string',
            title: 'Heading',
            description: 'Heading for the Board Committees section',
          },
          {
            name: 'cards',
            type: 'array',
            title: 'Cards',
            of: [
              {
                type: 'object',
                fields: [
                  {
                    name: 'cardHeading',
                    type: 'string',
                    title: 'Card Heading',
                  },
                  {
                    name: 'cardText',
                    type: 'text',
                    title: 'Card Text',
                  },
                ],
                preview: {
                  select: {
                    title: 'cardHeading',
                  },
                },
              },
            ],
            options: {
              layout: 'list',
            },
          },
        ],
      },
      {
        name: 'managementCommitteeSection',
        type: 'object',
        title: 'Management Committee Section',
        fields: [
          {
            name: 'heading',
            type: 'string',
            title: 'Heading',
            description: 'Heading for the Management Committee section',
          },
          {
            name: 'cards',
            type: 'array',
            title: 'Cards',
            of: [
              {
                type: 'object',
                fields: [
                  {
                    name: 'cardHeading',
                    type: 'string',
                    title: 'Card Heading',
                  },
                  {
                    name: 'cardText',
                    type: 'text',
                    title: 'Card Text',
                  },
                ],
                preview: {
                  select: {
                    title: 'cardHeading',
                  },
                },
              },
            ],
            options: {
              layout: 'list',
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
          title: title || 'Corporate Governance Page Content',
        };
      },
    },
  };
  
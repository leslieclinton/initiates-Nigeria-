export const secFilings = {
    name: 'secFilings',
    title: 'SEC Filings Page',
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
        name: 'pdfCards',
        title: 'PDF Cards',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'title',
                title: 'Title',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'pdfFile',
                title: 'PDF File',
                type: 'file',
                options: {
                  accept: '.pdf', // Restrict uploads to PDF files
                },
                validation: (Rule) => Rule.required(),
              },
            ],
            preview: {
              select: {
                title: 'title',
                media: 'pdfFile',
              },
              prepare({ title }) {
                return {
                  title,
                  subtitle: 'PDF File',
                };
              },
            },
          },
        ],
        validation: (Rule) => Rule.min(1).required(),
      },
    ],
    preview: {
      prepare() {
        return {
          title: 'SEC Filings Page Content',
        };
      },
    },
  };
  
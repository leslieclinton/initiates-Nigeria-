export const aboutPage = {
    name: 'aboutPage',
    title: 'About Page',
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
            initialValue: 'ABOUT THE INITIATES',
            validation: Rule => Rule.required(),
          },
        ],
      },
      {
        name: 'whoWeAreSection',
        title: 'Who We Are Section',
        type: 'object',
        fields: [
          {
            name: 'heading',
            title: 'Heading',
            type: 'string',
            initialValue: 'Who We Are',
            validation: Rule => Rule.required(),
          },
          {
            name: 'description1',
            title: 'Description Paragraph 1',
            type: 'text',
            validation: Rule => Rule.required(),
          },
          {
            name: 'description2',
            title: 'Description Paragraph 2',
            type: 'text',
            validation: Rule => Rule.required(),
          },
          {
            name: 'image',
            title: 'Who We Are Image',
            type: 'image',
            options: { hotspot: true },
            validation: Rule => Rule.required(),
          },
        ],
      },
      {
        name: 'missionSection',
        title: 'Our Mission Section',
        type: 'object',
        fields: [
          {
            name: 'heading',
            title: 'Heading',
            type: 'string',
            validation: Rule => Rule.required(),
          },
          {
            name: 'paragraph',
            title: 'Mission Description',
            type: 'text',
            validation: Rule => Rule.required(),
          },
        ],
      },
      {
        name: 'visionSection',
        title: 'Our Vision Section',
        type: 'object',
        fields: [
          {
            name: 'heading',
            title: 'Heading',
            type: 'string',
            validation: Rule => Rule.required(),
          },
          {
            name: 'paragraph',
            title: 'Vision Description',
            type: 'text',
            validation: Rule => Rule.required(),
          },
          {
            name: 'missionList',
            title: 'List of Missions',
            type: 'array',
            of: [{ type: 'string' }],
            validation: Rule => Rule.min(1).required(),
          },
        ],
      },
      {
        name: 'coreValuesSection',
        title: 'Our Core Values Section',
        type: 'object',
        fields: [
          {
            name: 'values',
            title: 'Core Values',
            type: 'array',
            of: [
              {
                type: 'object',
                fields: [
                  {
                    name: 'heading',
                    title: 'Value Heading',
                    type: 'string',
                    validation: Rule => Rule.required(),
                  },
                  {
                    name: 'listItems',
                    title: 'Value List Items',
                    type: 'array',
                    of: [{ type: 'string' }],
                    // Removed validation limits on list items
                  },
                ],
                validation: Rule => Rule.required(),
              },
            ],
            // Removed validation limit on the number of core values
          },
        ],
      },
    ],
    preview: {
        prepare() {
          return {
            title: 'About Us Page Content'
          };
        }
      }
  };
  
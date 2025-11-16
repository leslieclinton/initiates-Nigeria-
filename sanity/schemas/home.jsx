export const homePage = {
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    // Hero Section
    {
      name: 'heroSection',
      title: 'Hero Section',
      type: 'object',
      fields: [
        { name: 'heading1', title: 'Heading 1', type: 'string' },
        { name: 'heading3', title: 'Heading 3', type: 'string' },
        { name: 'paragraph', title: 'Paragraph', type: 'text' },
        { name: 'buttonText', title: 'Button Text', type: 'string' },
        {
          name: 'images',
          title: 'Slider Images',
          type: 'array',
          of: [{ type: 'image' }],
          options: {
            layout: 'grid',
          },
          description: 'Add multiple images to be displayed in a slider on the hero section.',
        },
      ],
    },
    // Services Section
    {
      name: 'servicesSection',
      title: 'Services Section',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'string', initialValue: 'OUR SERVICES' },
        { name: 'description', title: 'Description', type: 'text', initialValue: 'We offer a comprehensive range of services designed to meet the diverse needs in waste management and industrial cleaning' },
        {
          name: 'services',
          title: 'Service Cards',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'image', title: 'Service Image', type: 'image' },
                { name: 'heading', title: 'Service Heading', type: 'string' },
                {
                  name: 'listItems',
                  title: 'List Items',
                  type: 'array',
                  of: [{ type: 'string' }],
                },
              ],
            },
          ],
        },
      ],
    },
    // Equipment Snippet Section
    {
      name: 'equipmentSnippet',
      title: 'Equipment Snippet Section',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'paragraph', title: 'Paragraph', type: 'text' },
        { name: 'buttonText', title: 'Button Text', type: 'string' },
      ],
    },
    // Company Goals Section
    {
      name: 'companyGoals',
      title: 'Company Goals Section',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        {
          name: 'goals',
          title: 'Goals',
          type: 'array',
          of: [{ type: 'string' }],
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Home Page Content'
      };
    }
  }
};

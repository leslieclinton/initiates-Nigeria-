export const industrialCleaningEquipments = {
    name: 'industrialCleaningEquipments',
    title: 'Industrial Cleaning Equipments',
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
        name: 'equipmentCategories',
        title: 'Equipment Categories',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'categoryName',
                title: 'Category Name',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'equipments',
                title: 'Equipments',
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
                        name: 'image',
                        title: 'Image',
                        type: 'image',
                        options: {
                          hotspot: true,
                        },
                        validation: (Rule) => Rule.required(),
                      },
                      {
                        name: 'description',
                        title: 'Description',
                        type: 'text',
                      },
                      {
                        name: 'listItems',
                        title: 'List Items',
                        type: 'array',
                        of: [{ type: 'string' }],
                      },
                    ],
                    preview: {
                      select: {
                        title: 'title',
                      },
                    },
                  },
                ],
              },
            ],
            preview: {
              select: {
                title: 'categoryName',
              },
            },
          },
        ],
      },
    ],
    preview: {
      select: {
        title: 'heroSection.heading',
      },
      prepare({ title }) {
        return {
          title: title || 'Industrial Cleaning Equipments',
        };
      },
    },
  };
  
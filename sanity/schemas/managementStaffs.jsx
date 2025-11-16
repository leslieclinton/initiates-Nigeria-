export const managementStaffs = {
    name: 'managementStaffs',
    title: 'Management Staffs Page',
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
        name: 'nigeriaStaffs',
        title: 'Nigeria Staffs',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'photo',
                title: 'Photo',
                type: 'image',
                options: {
                  hotspot: true,
                },
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'fullName',
                title: 'Full Name',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'position',
                title: 'Position',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'description',
                title: 'Description',
                type: 'text',
                validation: (Rule) => Rule.required(),
              },
            ],
          },
        ],
      },
      {
        name: 'ugandaStaffs',
        title: 'Uganda Staffs',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'photo',
                title: 'Photo',
                type: 'image',
                options: {
                  hotspot: true,
                },
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'fullName',
                title: 'Full Name',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'position',
                title: 'Position',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'description',
                title: 'Description',
                type: 'text',
                validation: (Rule) => Rule.required(),
              },
            ],
          },
        ],
      },
    ],
    preview: {
      prepare() {
        return {
          title: 'Management Staffs Page',
        };
      },
    },
  };
  
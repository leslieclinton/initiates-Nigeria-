export const investorContact = {
  name: 'investorContact',
  title: 'Investor Contact Page',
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
      name: 'investorContacts',
      title: 'Investor Contacts',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'country',
              title: 'Country',
              type: 'string',
              options: {
                list: [
                  { title: 'Nigeria', value: 'nigeria' },
                  { title: 'Uganda', value: 'uganda' },
                ],
                layout: 'radio', // Optional: Change to dropdown if preferred
              },
              validation: Rule => Rule.required(),
            },
            {
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: Rule => Rule.required(),
            },
            {
              name: 'fullNameWithDesignation',
              title: 'Full Name with Designation',
              type: 'string',
              description: 'Example: Madu, Onyekwena & co. (Chartered Accountants)',
              validation: Rule => Rule.required(),
            },
            {
              name: 'address',
              title: 'Address',
              type: 'text',
            },
            {
              name: 'phoneNumber',
              title: 'Phone Number',
              type: 'string',
            },
            {
              name: 'email',
              title: 'Email',
              type: 'string',
            },
          ],
        },
      ],
      validation: Rule => Rule.min(1).required(),
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Investor Contact Page Content',
      };
    },
  },
};

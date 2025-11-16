export const clients = {
    name: 'clients',
    title: 'Our Clients',
    type: 'document',
    fields: [
      {
        name: 'clientName',
        title: 'Client Name',
        type: 'string',
        validation: Rule => Rule.required(),
      },
      {
        name: 'logo',
        title: 'Logo',
        type: 'image',
        options: {
          hotspot: true, // Allows for image cropping
        },
        validation: Rule => Rule.required().error('Please upload an image.'),
        description: 'Recommended image size: 350px by 190px for optimal display.',
      },
    ],
  };
  
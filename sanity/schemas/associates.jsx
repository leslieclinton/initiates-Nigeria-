export const associates = {
  name: 'associate',
  title: 'Our Associates',
  type: 'document',
  fields: [
    {
      name: 'brandName',
      title: 'Brand Name',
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
      description: 'Recommended image size: 835px by 475px for optimal display.',
    },
  ],
};

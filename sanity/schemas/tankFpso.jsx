export const tankFpso = {
    name: 'tankFpso',
    title: 'Tank/FPSO/FSO Sludge Evacuation Page',
    type: 'document',
    fields: [
      
      {
        name: 'contentSection',
        title: 'Content Section',
        type: 'object',
        fields: [
          {
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: Rule => Rule.required(),
          },
          {
            name: 'paragraph',
            title: 'Paragraph',
            type: 'text',
            validation: Rule => Rule.required(),
          },
          {
            name: 'images',
            title: 'Image Slider',
            type: 'array',
            of: [
              {
                type: 'image',
                options: {
                  hotspot: true, // Allows cropping in the Sanity editor
                },
              },
            ],
            validation: Rule => Rule.min(1).required(),
          },
        ],
      },
    ],

    preview: {
        prepare() {
          return {
            title: 'Tank/FPSO/FSO Sludge Evacuation Page Content'
          };
        }
      }
  };
  
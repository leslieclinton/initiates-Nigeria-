export const jobListing = {
    name: 'jobListing',
    title: 'Job Listing',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Job Title',
        type: 'string',
        validation: Rule => Rule.required().error('Job title is required'),
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'title',
          maxLength: 200,
        },
        validation: Rule => Rule.required().error('Slug is required'),
      },
      {
        name: 'country',
        title: 'Country',
        type: 'string',
        options: {
          list: [
            { title: 'Nigeria', value: 'nigeria' },
            { title: 'Uganda', value: 'uganda' },
          ],
          layout: 'radio',
        },
        validation: Rule => Rule.required().error('Country selection is required'),
      },
      {
        name: 'shortDescription',
        title: 'Job Short Description',
        type: 'text',
        rows: 3,
        validation: Rule => Rule.required().max(200).warning('Short description should be concise'),
      },
      {
        name: 'fullContent',
        title: 'Full Blog Content',
        type: 'array',
        of: [{ type: 'block' }],
        validation: Rule => Rule.required().error('Full content is required'),
      },
      {
        name: 'applyLink',
        title: 'External Link to Apply',
        type: 'url',
        validation: Rule => Rule.uri().error('Must be a valid URL'),
      },
      {
        name: 'jobStatus',
        title: 'Job Status',
        type: 'string',
        options: {
          list: [
            { title: 'Available', value: 'available' },
            { title: 'Closed', value: 'closed' },
          ],
          layout: 'radio',
        },
        initialValue: 'available',
        validation: Rule => Rule.required().error('Job status is required'),
      },
      {
        name: 'postedDate',
        title: 'Date Posted',
        type: 'datetime',
        validation: Rule => Rule.required().error('Date is required'),
      },
    ],
  };
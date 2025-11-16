// schemas/blog.js


export const post = {
    name: 'blog',
    title: 'Blog',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
        validation: Rule => Rule.required().min(10).max(80),
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'title',
          maxLength: 96,
        },
        validation: Rule => Rule.required(),
      },
      {
        name: 'publishedAt',
        title: 'Published at',
        type: 'datetime',
        validation: Rule => Rule.required(),
      },
      {
        name: 'mainImage',
        title: 'Main Image',
        type: 'image',
        options: {
          hotspot: true,
        },
      },
      {
        name: 'excerpt',
        title: 'Excerpt',
        type: 'text',
        description: 'A brief summary of the post (150–200 characters).',
        validation: Rule => Rule.max(200),
      },
      {
        name: 'body',
        title: 'Body',
        type: 'blockContent', // Make sure blockContent is defined properly
      },
      {
        name: 'country',
        title: 'Country',
        type: 'string',
        options: {
          list: [
            { title: 'Uganda', value: 'uganda' },
            { title: 'Nigeria', value: 'nigeria' },
            { title: 'General', value: 'general' },
          ],
          layout: 'radio', // You can use 'dropdown' instead if you prefer a dropdown menu
        },
      },
      {
        name: 'categories',
        title: 'Categories',
        type: 'array',
        of: [{ type: 'reference', to: { type: 'category' } }],
      },
      {
        name: 'author',
        title: 'Author',
        type: 'reference',
        to: [{ type: 'author' }],
      },
    ],
  
    preview: {
      select: {
        title: 'title',
        media: 'mainImage',
      },
      prepare(selection) {
        const { title, media } = selection;
        return {
          title,
          media,
        };
      },
    },
  };
  
  // schemas/author.js
  
  export const author = {
    name: 'author',
    title: 'Author',
    type: 'document',
    fields: [
      {
        name: 'name',
        title: 'Name',
        type: 'string',
      },
    ],
  };
  
  // schemas/category.js
  
 
export const category = {
    name: 'category',
    title: 'Category',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
        validation: Rule => Rule.required(),
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'title',
          maxLength: 96,
        },
        validation: Rule => Rule.required(),
      },
      {
        name: 'description',
        title: 'Description',
        type: 'text',
      },
    ],
  };
  
  // schemas/blockContent.js
  
  export const blockContent = {
    name: 'blockContent',
    title: 'Block Content',
    type: 'array',
    of: [
      {
        type: 'block',
        styles: [
          { title: 'Normal', value: 'normal' },
          { title: 'H1', value: 'h1' },
          { title: 'H2', value: 'h2' },
          { title: 'H3', value: 'h3' },
          { title: 'H4', value: 'h4' },
          { title: 'Quote', value: 'blockquote' },
        ],
        lists: [{ title: 'Bullet', value: 'bullet' }],
        marks: {
          decorators: [
            { title: 'Strong', value: 'strong' },
            { title: 'Emphasis', value: 'em' },
          ],
          annotations: [
            {
              name: 'link',
              title: 'URL',
              type: 'object',
              fields: [
                {
                  name: 'href',
                  title: 'URL',
                  type: 'url',
                },
              ],
            },
          ],
        },
      },
      {
        type: 'image',
        options: { hotspot: true },
      },
    ],
  };
  
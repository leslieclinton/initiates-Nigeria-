import React from 'react';
import { client } from '../../../../sanity/lib/client';
import styles from './blogPost.module.css';
import Image from 'next/image';
import imageUrlBuilder from '@sanity/image-url';
import CustomPortableText from '../../components/portableTexts/CustomPortableText';
import ShareButtons from '../../components/shareButton/ShareButtons';
import { notFound } from 'next/navigation'; // Import the notFound function

// Set up the image builder for Sanity
const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

async function getData(slug) {
  const query = `*[_type == "blog" && slug.current == "${slug}"][0] {
    title,
    body,
    mainImage,
    publishedAt,
    "slug": slug.current,
    categories[]->{
      title
    }
  }`;

  const data = await client.fetch(query);
  return data;
  
}

async function page({ params }) {
  const data = await getData(params.slug);

  if (!data) {
    return notFound(); // Return 404 page if data is not found
  }

  return (
    <div className={styles.blogPost}>
      <div className={styles.intro}>
        <span className={styles.category}>
          {data.categories?.map((category) => category.title).join(', ')}
        </span>
        <h1>{data.title}</h1>
        <p>{new Date(data.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      <div className={styles.blogImage}>
        <Image 
          src={urlFor(data.mainImage).url()} 
          alt={data.title} 
          fill
          responsive='true'
        />
      </div>
      <section className={styles.blogContent}>
        <CustomPortableText value={data.body}/>

       <ShareButtons title={data.title} postUrl={`/blog/${params.slug}`} />  
      </section>

    </div>
  );
}

export default page;

import React from 'react';
import { client } from '../../../../../sanity/lib/client';
import imageUrlBuilder from '@sanity/image-url';
import ShareButtons from '../../../components/shareButton/ShareButtons';
import styles from '../../jobContent.module.css'
import CustomPortableText from '../../../components/portableTexts/CustomPortableText';

import BreadCrumb from '../../../components/breadcrumb/BreadCrumb'

// Set up the image builder for Sanity
const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

async function getData(slug) {
  const query = `*[_type == "jobListing" && slug.current == "${slug}"][0] {
   "slug": slug.current,
     fullContent
}`;

  const data = await client.fetch(query);
  return data;
}

async function page({ params }) {
  const data = await getData(params.slug);


  return (
    <div className={styles.jobCtn}>
                   <BreadCrumb />


      <section className={styles.jobContent}>
        <CustomPortableText value={data.fullContent}/>
        
       <ShareButtons title={data.title} postUrl={`/blog/${params.slug}`} />  
      </section>
    </div>

  );
}

export default page;

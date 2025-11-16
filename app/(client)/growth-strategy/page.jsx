"use client"

import React from 'react';
import styles from './style.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import Image from 'next/image';
import ImageCarousel from '../components/imageCarousel/ImageCarousel';
import LogoCarousel from '../components/logoCarousel/LogoCarousel';

import { useEffect, useState } from "react";
import Preloader from "../components/preloader/Preloader";
import imageUrlBuilder from "@sanity/image-url";
import { client } from '../../../sanity/lib/client';

// Set up the image builder for Sanity
const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source);
}


function Page() {
      // Data State
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      const query = `*[_type == "growthStrategy"][0]{
  title,
  heroSection {
    heading
  },
  contentSection {
    heading,
    listItems,
    paragraph,
    image {
      asset -> {
        _id,
        url
      }
    }
  }
}
`;
      const data = await client.fetch(query);
      setContent(data);
      setLoading(false); // Set loading to false after data is fetched
      
    }

    fetchContent();
  }, []);

  if (loading) {
    return <Preloader/>;
  }

  return (
    <div>
        <ServicesHeader title={content.heroSection.heading} />
        <main >
            <div className={styles.ewaste}>
                <div className={styles.ewasteContent}>
                    <h2>{content.contentSection.heading}</h2>
                    <div>
                        <ul>
                          {content.contentSection.listItems.map((item, idx)=>(
                            <li key={idx}><Image src='/images/check.svg' alt='check icon' height={30} width={30}/>
                            <p> {item} </p>
                          </li>
                          ))}
                     
                         
            
                        </ul>
                    </div>

                    <h3>{content.contentSection.paragraph}</h3>
                </div>
                
                <div className={styles.ewasteImage}>
                    <Image src={content.contentSection.image.asset.url} alt='Growth Strategy' fill/>
                </div>
          
            </div>
        </main>

        <section>
                <LogoCarousel />
      </section>

    </div>
  )
}

export default Page
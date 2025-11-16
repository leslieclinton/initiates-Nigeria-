'use client';

import React, { useEffect, useState } from 'react';
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import styles from './styles.module.css';
import Image from 'next/image';
import Preloader from '../components/preloader/Preloader';
import imageUrlBuilder from "@sanity/image-url";
import { client } from '../../../sanity/lib/client';
import { PortableText } from '@portabletext/react';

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
      const query = `
        *[_type == "experiences"][0]{
          heroSection{
            heading
          },
          categories[]{
            title,
            cards[]{
              image{
                asset->{
                  url
                }
              },
              details[]{
                ...
              }
            }
          }
        }`;

      const data = await client.fetch(query);
      setContent(data);
      setLoading(false); // Set loading to false after data is fetched
    }

    fetchContent();
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div>
      <ServicesHeader title={content.heroSection.heading} />
      <main>
        <div className={styles.experiences}>
          {content.categories.map((category, idx) => (
            <div className={styles.category} key={idx}>
              <h2>{category.title}</h2>
              {category.cards.map((card, idx) => (
                <div className={styles.card} key={idx}>
                  <div className={styles.cardImage}>
                    <Image src={card.image.asset.url} fill alt="Image" />
                  </div>
                  <div className={styles.content}>
                    <PortableText value={card.details} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Page;

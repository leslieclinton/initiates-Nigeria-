'use client';
import Image from 'next/image';
import styles from './Associates.module.css';
import { groq } from 'next-sanity';
import { client } from '../../../../sanity/lib/client';
import imageUrlBuilder from '@sanity/image-url';
import { useEffect, useState } from 'react';

// Set up the image builder for Sanity
const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

// Fetching associates data with caching
async function getData() {
  const associatesQuery = groq`*[_type == "associate"] {
      brandName,
      logo {
        asset -> {
          _id,
          url
        }
      },
      website // Assuming there's a website field to link the logo
    }`;

  const data = await client.fetch(associatesQuery);
  return data;
}

export default function Associates() {
  const [associates, setAssociates] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Function to fetch and cache data
    async function fetchAssociates() {
      const cacheKey = 'associatesData';
      const cachedData = localStorage.getItem(cacheKey);
      
      if (cachedData) {
        setAssociates(JSON.parse(cachedData));
        setLoading(false);
      } else {
        const data = await getData();
        setAssociates(data);
        localStorage.setItem(cacheKey, JSON.stringify(data)); // Cache the data in local storage
        setLoading(false);
      }
    }

    fetchAssociates();
  }, []);

  if (loading) {
    return <div>Loading...</div>; // Optional loading state
  }

  return (
    <section className={styles.associatesCtn}>
      <h3>OUR ASSOCIATES</h3>
      <div className={styles.associates}>
        {associates.map((associate) => (
          <div className={styles.associate} key={associate.brandName}>
            <a href={associate.website} target="_blank" rel="noopener noreferrer">
              <Image 
                src={associate.logo.asset.url} 
                alt={`${associate.brandName} Logo`} 
                fill 
                style={{ objectFit: 'contain' }} // Ensure logos maintain aspect ratio
              />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

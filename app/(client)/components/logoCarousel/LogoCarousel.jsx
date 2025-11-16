"use client";
import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import styles from './logoCarousel.module.css';
import imageUrlBuilder from '@sanity/image-url';
import { client } from '../../../../sanity/lib/client';

const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

const settings = {
  infinite: true,
  slidesToShow: 6,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  arrows: false,
  dots: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
  ],
};

export default function LogoCarousel() {
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      // Check if data exists in Local Storage and is still valid
      const cachedData = localStorage.getItem('logos');
      const cacheTime = localStorage.getItem('logos-cache-time');

      // Cache is valid for 24 hours (86400000 ms)
      const cacheDuration = 86400000;

      if (cachedData && cacheTime && (Date.now() - cacheTime < cacheDuration)) {
        // Load data from cache
        setLogos(JSON.parse(cachedData));
        setLoading(false);
      } else {
        // Fetch data from Sanity if no valid cache exists
        const query = `*[_type == "clients"] {
          clientName,
          logo {
            asset -> {
              _id,
              url
            }
          }
        }`;

        try {
          const data = await client.fetch(query);
          setLogos(data);

          // Store fetched data and timestamp in Local Storage
          localStorage.setItem('logos', JSON.stringify(data));
          localStorage.setItem('logos-cache-time', Date.now());
        } catch (error) {
          console.error("Error fetching logos:", error);
        } finally {
          setLoading(false);
        }
      }
    }

    fetchContent();
  }, []);

  if (loading) {
    return <>..Loading</>;
  }

  return (
    <section className={styles.carouselContainer}>
      <div className={styles.carouselTitle}>
        <h3>Our Major Clients</h3>
      </div>
      <div className={styles.carousel}>
        <Slider {...settings}>
          {logos.map((logo, index) => (
            <div key={index} className={styles.logoWrapper}>
              <Image 
                src={logo.logo.asset.url} 
                alt={logo.clientName} 
                width={200} 
                height={100} 
                className={styles.logo}
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

"use client"

import React from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import styles from './multipleSlider.module.css'; // Create this CSS module

const images = [
  '/images/waste.jpg',
  '/images/waste.jpg',
  '/images/waste.jpg',
  '/images/waste.jpg',
  '/images/waste.jpg',
  
  // Add more images as needed
];

const settings = {
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: true,
  dots: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const ImageCarousel = () => {
  return (
    <section className={styles.carouselContainer}>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className={styles.imageWrapper}>
            <Image
              src={image}
              alt={`Slide ${index + 1}`}
              resource='true'
              width={800}
              height={400}
              className={styles.image}
            />
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default ImageCarousel;

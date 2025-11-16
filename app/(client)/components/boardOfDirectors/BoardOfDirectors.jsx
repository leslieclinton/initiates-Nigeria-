'use client'

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './styles.module.css';
import { FiChevronRight } from "react-icons/fi";
import Image from 'next/image';
import { IoCloseCircle } from "react-icons/io5";

import imageUrlBuilder from "@sanity/image-url";
import { client } from '../../../../sanity/lib/client';

// Set up the image builder for Sanity
const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source);
}

function BoardOfDirectors() {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDirector, setSelectedDirector] = useState(null);

  useEffect(() => {
    async function fetchContent() {
      const query = `*[_type == "boardOfDirectors"][0] {
        heroSection {
          heading
        },
        directorsSection[] {
          image {
            asset->{
              url
            }
          },
          fullName,
          designation,
          description1,
          description2
        }
      }`;
      const data = await client.fetch(query);
      setContent(data);
      setLoading(false);
    }

    fetchContent();
  }, []);

  if (loading) {
    return <div>...Loading</div>;
  }

  const handleCardClick = (director) => {
    setSelectedDirector(director);
  };

  const handleCloseOverlay = () => {
    setSelectedDirector(null);
  };

  const overlayVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { y: 50, opacity: 0 },
  };

  return (
    <div className={styles.directors}>
      {content.directorsSection.map((director, idx) => (
        <div 
          key={idx} 
          className={styles.director} 
          onClick={() => handleCardClick(director)}
        >
          <div className={styles.image}>
            <Image src={director.image.asset.url} alt="Director" fill />
          </div>

          <div className={styles.content}>
            <div>
              <h3>{director.fullName}</h3>
              <p>{director.designation}</p>
            </div>
            {/* <FiChevronRight /> */}
          </div>
        </div>
      ))}

      <AnimatePresence>
        {selectedDirector && (
          <motion.div 
            className={styles.overlay} 
            initial="hidden" 
            animate="visible" 
            exit="exit" 
            variants={overlayVariants} 
            transition={{ duration: 0.5 }}
          >
            <div className={styles.info}>
              <div className={styles.infoImage}>
                <Image 
                  src={selectedDirector.image.asset.url} 
                  alt={selectedDirector.fullName} 
                  fill 
                />
              </div>
              <div className={styles.infoContent}>
                <h3>{selectedDirector.fullName}</h3>
                <span>{selectedDirector.designation}</span>
                <p>{selectedDirector.description1}</p>
                <p>{selectedDirector.description2}</p>
              </div>

              <IoCloseCircle 
                className={styles.closeIcon} 
                onClick={handleCloseOverlay} 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default BoardOfDirectors;

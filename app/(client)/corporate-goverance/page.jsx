/* eslint-disable react/no-unescaped-entities */
"use client"

import React from 'react';
import styles from './corporate.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import DirectorCard from '../components/directorCard/DirectorCard';
import { directors } from '../data/directors';
import PresentationDownload from '../components/presentationDownload/PresentationDownload';
import { motion } from 'framer-motion';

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
      const query = `*[_type == "corporateGoverance"][0]{
  title,
  heroSection {
    heading
  },
  introSection {
    paragraph1,
    paragraph2
  },
  boardCommitteesSection {
    heading,
    cards[] {
      cardHeading,
      cardText
    }
  },
  managementCommitteeSection {
    heading,
    cards[] {
      cardHeading,
      cardText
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
        <main className={styles.main}>
            <div className={styles.intro}>
               
                <motion.p 
                initial={{opacity: 0, y:30}}
                whileInView={{opacity: 1, y:0}}
                transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
                viewport={{ once: true, amount: 0.2}}>{content.introSection.paragraph1}</motion.p>
                <motion.p 
                initial={{opacity: 0, y:30}}
                whileInView={{opacity: 1, y:0}}
                transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
                viewport={{ once: true, amount: 0.2}}> {content.introSection.paragraph2}</motion.p>
            </div>

            <section className={styles.committee}>
                <div className={styles.committeeHeading}>
                    <h4>{content.boardCommitteesSection.heading}</h4>
                </div>
                <div className={styles.committeeCards}>
                {content.boardCommitteesSection.cards.map((card, idx)=>(
                   <motion.div key={idx} className={styles.committeeCard}
                   initial={{opacity: 0, x:-30}}
                   whileInView={{opacity: 1, x:0}}
                   transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0 }}
                   viewport={{ once: true, amount: 0.2}} >
                       <h5>{card.cardHeading}</h5>
                       <p>{card.cardText}</p>
                   </motion.div>
                ))}
                </div>
            </section>

  

            <section className={styles.mgt}>
                <h3>MANAGEMENT COMMITTEES</h3>
                <h3>{content.managementCommitteeSection.heading}</h3>
                <div className={styles.mgtCards}>

                  {content.managementCommitteeSection.cards.map((card, idx)=>(
                    <div key={idx} className={styles.mgtCard}>
                    <h5>{card.cardHeading}</h5>
                    <p>{card.cardText}</p>
                </div>
                  ))}
                  
                </div>
            </section>
            <PresentationDownload cardTitle='Board Roles & Responsibilities'/>
        </main>

        
    </div>
  )
}

export default Page
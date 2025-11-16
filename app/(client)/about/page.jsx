"use client"

import React, { useEffect } from 'react';
import styles from './about.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import Image from 'next/image';
import Goals from '../components/goals/Goals';
import LogoCarousel from '../components/logoCarousel/LogoCarousel';
import { motion } from 'framer-motion';

// import Preloader from "./components/preloader/Preloader";
import Preloader from '../components/preloader/Preloader'
import imageUrlBuilder from "@sanity/image-url";
import { client } from '../../../sanity/lib/client';
import { useState } from 'react';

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
    async function fetchHomeContent() {
      const query = `*[_type == "aboutPage"][0]{
  heroSection {
    heading
  },
  whoWeAreSection {
    heading,
    description1,
    description2,
    image {
      asset -> {
        url
      }
    }
  },
  missionSection {
    heading,
    paragraph
  },
  visionSection {
    heading,
    paragraph,
    missionList
  },
  coreValuesSection {
    values[] {
      heading,
      listItems
    }
  }
}`;

      const data = await client.fetch(query);
      setContent(data);
      setLoading(false); // Set loading to false after data is fetched
      
    }

    fetchHomeContent();
  }, []);

  if (loading) {
    // Display a loading indicator while fetching data
    return <Preloader/>;
  }
  return (
    <div>
        <ServicesHeader title={content.heroSection.heading}/>
        <main className={styles.main}>
            <section className={styles.intro}>
                <motion.div className={styles.introContent}
                   initial={{ opacity:0}}
                   whileInView={{ opacity: 1}}
                   transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                   viewport={{ once: true, amount: 0.5 }}
                >
                    <h2>{content.whoWeAreSection.heading}</h2>
                    <p>{content.whoWeAreSection.description1}</p>
                    <p>{content.whoWeAreSection.description2}</p>
                </motion.div>
                <motion.div
                    className={styles.introImage}
                    initial={{ clipPath: 'circle(0.5% at 50% 50%)' }}
                    whileInView={{ clipPath: 'circle(70.7% at 50% 50%)' }}
                    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                    viewport={{ once: true, amount: 0.5 }}
                >
      <Image src={content.whoWeAreSection.image.asset.url} alt='image' fill responsive="true" />
    </motion.div>
            </section>

            <section   id="vm"className={styles.vm}>
                <motion.div  className={styles.vision}
                     initial={{ opacity:0, y:30}}
                     whileInView={{ opacity: 1, y : 0}}
                     transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                     viewport={{ once: true, amount: 0.5 }}
                >
                    <h2>{content.missionSection.heading}</h2>
                    <p>{content.missionSection.paragraph} </p>
                </motion.div>
                <motion.div className={styles.mission}
                     initial={{ opacity:0, y:30}}
                     whileInView={{ opacity: 1, y: 0}}
                     transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2, }}
                     viewport={{ once: true, amount: 0.5 }}
                >
                    <h2>{content.visionSection.heading}</h2>
                    <p> {content.visionSection.paragraph} </p>
                        <ul>
                            {content.visionSection.missionList.map((vision, i)=>(
                                <li key={i}>{vision}</li>
                            ))}
                        </ul>
                </motion.div>
            </section>

            <section className={styles.values}>
                <h2>TIG Business Core Values Are: </h2>
                <div className={styles.valueCards}>

                    {
                      content.coreValuesSection.values.map((value, i) =>(
                        <div key={i} className={styles.valueCard}>
                        <h3>{value.heading}</h3>
                        <ul>
                        {value.listItems.map((val, idx)=>(
                            <li key={idx}>{val} </li>
                        ))}
                        </ul> 
                        <div className={styles.image}>
                         
                         {value.heading ==='Professionalism' && <video src="/images/professionalism.mp4" autoPlay loop muted className={styles.video} />} 
                         {value.heading ==='Innovation' && <video src="/images/innovation.mp4" autoPlay loop muted className={styles.video} />} 
                         {value.heading ==='Commitment' && <video src="/images/commitment.mp4" autoPlay loop muted className={styles.video} />} 
                        </div>

                    </div>
                      ))  
                    }

                </div>

            </section>

            <motion.section id='goal'
            initial={{ opacity:0, y:30}}
            whileInView={{ opacity: 1, y: 0}}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2, }}
            viewport={{ once: true, amount: 0.5 }}
            >
            <Goals />
           </motion.section>
        </main>
         <LogoCarousel/>
    </div>
  )
}

export default Page
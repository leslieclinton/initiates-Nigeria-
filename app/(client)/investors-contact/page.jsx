"use client"


import React from 'react';
import styles from './investorsContact.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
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
          const query = `*[_type == "investorContact"][0]{
                        heroSection {
                          heading
                        },
                        investorContacts[ country == "nigeria" ] {
                          title,
                          fullNameWithDesignation,
                          address,
                          phoneNumber,
                          email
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
        <ServicesHeader title={content.heroSection.heading}/>
   
        <main className={styles.investors}>

          {content.investorContacts.map((investor, idx)=>(
                    <motion.div key={idx}
                      className={styles.investor}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
                      viewport={{ once: true, amount: 0.5 }}>

                    <h2>{investor.title && investor.title }</h2>
                    <p className={styles.name}>{investor.fullNameWithDesignation && investor.fullNameWithDesignation }</p>
                    <div className={styles.contact}>
                      <p className={styles.address}>{investor.address && investor.address }</p>
                      <p className={styles.phone}> {investor.phoneNumber && investor.phoneNumber }</p>
                      <p className={styles.email}>{investor.email && investor.email }</p>  
                    </div>
                  </motion.div>
          ))}

         
    
        </main> 
    
    </div>
  )
}

export default Page
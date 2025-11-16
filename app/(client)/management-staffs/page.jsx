'use client'
import React, { useEffect, useState } from 'react';
import styles from './style.module.css';
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import Image from 'next/image';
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
            const query = `*[_type == "managementStaffs"] {
                            heroSection {
                              heading
                            },
                            nigeriaStaffs[] {
                              photo {
                                asset -> {
                                  url
                                }
                              },
                              fullName,
                              position,
                              description
                            }
                          }[0]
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
      
      <main>
        <div className={styles.cards}>
          {content.nigeriaStaffs.map((staff, i) => (
            <div className={styles.card} key={i}>
              <div className={styles.cardImage}> 
                <Image src={staff.photo.asset.url} alt={staff.fullName} fill />
              </div>
              
              <div className={styles.content}>
                <div className={styles.title}>
                  <h3>{staff.fullName}</h3>
                  <span>{staff.position}</span>
                </div>
                <p className={styles.desc}>{staff.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Page;

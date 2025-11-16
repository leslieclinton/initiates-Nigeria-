'use client';

import React, { useEffect, useState } from 'react';
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import styles from './contact.module.css';
import Image from 'next/image';
import ContactForm from '../components/contactForm/ContactForm';
import GoogleMap from '../components/googleMap/GoogleMap';
import Preloader from '../components/preloader/Preloader';
import { client } from '../../../sanity/lib/client';

function Page() {
  // State for fetched content
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch content from Sanity
  useEffect(() => {
    const fetchContactContent = async () => {
      const query = `*[_type == "contactPageNG"][0] {
        heroSection {
          heading
        },
        nigeriaSection {
          informationList[] {
            title,
            text
          }
        },
        googleMapInfo[] {
          location,
          embedLink
        }
      }`;

      const data = await client.fetch(query);
      setContent(data);
      setLoading(false);
    };

    fetchContactContent();
  }, []);

  // Show preloader while loading
  if (loading) {
    return <Preloader />;
  }

  const { heroSection, nigeriaSection, googleMapInfo } = content;

  return (
    <div>
      <ServicesHeader title={heroSection?.heading || 'Contact us'} />

      <main className={styles.contactCtn}>
        <div className={styles.contentsCtn}>
          <div className={styles.contents}>
            <div>
              {nigeriaSection.informationList.map((info, index) => (
                <div key={index}>
                  <h3>{info.title}</h3>
                  <p>{info.text}</p>
                </div>
              ))}
            </div>
          </div>

          <ul className={styles.contentSocial}>
            <li>
              <a href="https://www.instagram.com/theinitiatesplc/" target="_blank" rel="noreferrer">
                <Image src="/images/IG.svg" height={40} width={40} alt="Instagram" />
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/theinitiatesplc" target="_blank" rel="noreferrer">
                <Image src="/images/FB.svg" height={40} width={40} alt="Facebook" />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/the-initiates-plc" target="_blank" rel="noreferrer">
                <Image src="/images/LINKEDIN.svg" height={40} width={40} alt="LinkedIn" />
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@theinitiatesplc494" target="_blank" rel="noreferrer">
                <Image src="/images/YOUTUBE.svg" height={40} width={40} alt="YouTube" />
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.contact}>
          <ContactForm />
        </div>
      </main>

      <section className={styles.contactMap}>
        {googleMapInfo.map((map, index) => (
          <div key={index}>
            <GoogleMap location={map.embedLink} />
            <h3>{map.location}</h3>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Page;

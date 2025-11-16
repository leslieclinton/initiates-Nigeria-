'use client'

import React from 'react';
import styles from './sec.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import PdfDownloadCard from '../components/pdfDownloadCard/PdfDownloadCard';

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
            const query = `*[_type == "secFilings"][0]{
                          heroSection {
                            heading
                          },
                          pdfCards[] {
                            title,
                            "pdfUrl": pdfFile.asset->url // Retrieve the PDF file URL
                          }
                        }`;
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
        
        <main className={styles.main}>
          <div className={styles.content}>
            <p>In compliance with the code of Corporate Governance, The Initiates Plc (TIP) has ensured that all statutory requirements are adequately met by filling its financial returns to Securities and Exchange Commission (SEC).</p>
          </div>
          <div className={styles.sec}>
               {content.pdfCards.map((item, index) => (
                  <PdfDownloadCard
                    key={index}
                    // imageSrc={item.imageSrc}
                    title={item.title}
                    pdfUrl={item.pdfUrl}
                  />
                ))}

          </div>

      

            {/* <PdfDownloadCard imageSrc="/images/pdf.svg" title="Sample Document" pdfUrl="/documents/sample.pdf"/>  */}
        </main>
    </div>
  )
}

export default Page
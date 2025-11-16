import React from 'react';
import styles from './presentationDownload.module.css'
import Image from 'next/image';

function PresentationDownload({cardTitle, pdfTitle, pdfURL}) {
  return (
    <div className={styles.container}>
        <h3>Download Presentation</h3>

        <div className={styles.cards}>
             <div className={styles.card}>
                <div className={styles.image}> <Image alt='PDF' src='/images/pdf.svg' fill /> </div>
                <p>{cardTitle}</p>
                <a
                href={pdfURL}  // Path to the PDF file in the public directory
                download={pdfTitle}   // Suggested name for the downloaded file
                className={styles.download}   // Custom class for styling
                target='_blank'
                >
                Download 
                </a>
            </div>
            
            
        </div>
    
    </div>
  )
}

export default PresentationDownload
// components/Card.js
"use client"

import Image from 'next/image';
import Link from 'next/link';
import styles from './pdfDownloadCard.module.css'; // You can customize this CSS module

import { motion } from 'framer-motion';

const PdfDownloadCard = ({ imageSrc, title, pdfUrl }) => {
  return (
    <motion.div className={styles.card}
    
    initial={{opacity: 0, y:30}}
    whileInView={{opacity: 1, y:0}}
    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    viewport={{ once: true, amount: 0.2}}
    >
      <div className={styles.imageWrapper}>
        <Image 
          src='/images/pdf.svg'
          alt={title} 
          responsive="true"
          fill
        />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <a href={pdfUrl} download className={styles.downloadButton}>
        Download PDF
      </a>
    </motion.div>
  );
};

export default PdfDownloadCard;

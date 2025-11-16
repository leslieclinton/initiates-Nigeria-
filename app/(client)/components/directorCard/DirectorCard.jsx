
"use client"
import React from 'react';
import styles from  './directorCard.module.css'
import Image from 'next/image';
import { motion } from 'framer-motion';

function DirectorCard({imageUrl, name, position}) {
  return (
    <motion.div className={styles.card}
    
    initial={{opacity: 0, y:30}}
    whileInView={{opacity: 1, y:0}}
    transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0 }}
    viewport={{ once: true, amount: 0.5}}
    >
        <div className={styles.imageContainer}>
            <Image src={imageUrl} alt='Director' responsive='true' fill/>
        </div>
        <div className={styles.texts}>
        <h3>{name}</h3>
        <p>{position}</p>
        </div>
    </motion.div>
  )
}

export default DirectorCard
"use client"

import React from 'react';
import styles from './career.module.css';
import Link from 'next/link';
import Image from 'next/image';


import { motion } from 'framer-motion';

function page() {
  return (
    <div className={styles.career}>
        <section className={styles.header}>
            <h1>Career at The Initiates</h1>
            <p>Explore opportunities to take your career to the next level. Whether you are a graduate or an experienced professional. Discover the impact you could make with a career at The Initiates PLC.</p>
       </section>

       <section className={styles.location}>
        <h3 className={styles.title}>Choose Location</h3>

        <div className={styles.cards}>
            <motion.div className={styles.card}
             initial={{opacity: 0, y:30}}
             whileInView={{opacity: 1, y:0}}
             transition={{ type: 'spring', stiffness: 100, damping: 20 }}
             viewport={{ once: true, amount: 0.2}}
            >
                <div className={styles.cardImage}> <Image src='/images/Nigeria-Career-flag.jpg' alt='Nigeria Flag' fill resposive="true"/> </div>
                <h3>Find job opportunities in Nigeria</h3>
            <Link href='/career/ng'> Select</Link>
            </motion.div>
            <motion.div className={styles.card}
             initial={{opacity: 0, y:30}}
             whileInView={{opacity: 1, y:0}}
             transition={{ type: 'spring', stiffness: 100, damping: 20 }}
             viewport={{ once: true, amount: 0.2}}
            >
            <div className={styles.cardImage}> <Image src='/images/Uganda-Career-flag.jpg' alt='Uganda Flag' fill resposive="true"/> </div>
            <h3>Find job opportunities in Uganda</h3>
                <Link href='/career/ug'> Select</Link>

            </motion.div>

            

        </div>
       </section>


        
    </div>
  )
}

export default page
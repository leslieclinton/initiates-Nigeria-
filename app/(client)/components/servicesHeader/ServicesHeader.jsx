"use client"

import React from 'react';
import styles from './servicesHeader.module.css';
import { motion } from 'framer-motion';

function ServicesHeader({title}) {
  return (
    <div className={styles.ServicesHeader}

    >
        <motion.h1
         initial={{ opacity: 0, y: 50 }}
         whileInView={{ opacity: 1, y: 0 }}
         transition={{duration: .5}}
        
        >{title}</motion.h1>
    </div>
  )
}

export default ServicesHeader
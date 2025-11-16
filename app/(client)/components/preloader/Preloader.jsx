"use client"
import React from 'react';
import { motion } from 'framer-motion';

import style from './Preloader.module.css'

function Preloader() {
  return (
      <div className="loader-container">
        <div className="loader">
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
        </div>
      </div>
    );
}

export default Preloader
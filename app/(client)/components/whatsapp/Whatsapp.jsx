import React from 'react';
import styles from './whatsapp.module.css';
import { IoLogoWhatsapp } from "react-icons/io";

function Whatsapp() {
  return (
    <a 
      href='https://wa.me/+2349131075922' 
      target='_blank' 
      rel='noopener noreferrer' 
      className={styles.whatsapp}
    >
      <IoLogoWhatsapp/>
      <p>Chat With Us</p>
    </a>
  );
}

export default Whatsapp;

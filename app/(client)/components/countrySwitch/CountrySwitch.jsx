import React from 'react';
import styles from './countrySwitch.module.css'

import Image from 'next/image';

import { GoArrowUpRight, GoChevronRight, GoChevronLeft   } from "react-icons/go";
import Link from 'next/link';

function CountrySwitch() {
  return (
    <div className={styles.countries}>
    <a href='https://initiatesgroup.ng' target='_blank' nofollow="true" className= {styles.country}>
      <div className={styles.countryImage}> <Image src='/images/Nigeria-flag.png' alt='Nigeria Flag' fill /> </div>
      <span>Nigeria</span>
      <GoArrowUpRight/>
    </a>
    <a href='https://www.theinitiatesug.com/' target='_blank' nofollow="true"  className= {styles.country}>
      <div className={styles.countryImage}> <Image src='/images/Uganda-flag.png' alt='Uganda Flag' fill /> </div>
      <span>Uganda</span>

      <GoArrowUpRight/>
    </a>
    <Link href='namibia' className= {styles.country}>
      <div className={styles.countryImage}> <Image src='/images/Namibia-flag.png' alt='Uganda Flag' fill /> </div>
      <span>Namibia</span>

      <GoArrowUpRight/>
    </Link>
  </div>
  )
}

export default CountrySwitch
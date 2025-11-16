"use client"

import Link from 'next/link';
import styles from './mobileNav.module.css';
import Image from 'next/image';


import { motion, AnimatePresence } from 'framer-motion';

import { GoArrowUpRight, GoChevronRight, GoChevronLeft   } from "react-icons/go";
import { useState } from 'react';


const container = {
  hidden: { height: 0 },
  visible: {
   height: "100vh",
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.05,
      ease: [.4,0,.6,1]
    }
  }
};

const item = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1
  }
};
   
function MobileNav({ toggle}) {

  const [parentNav, setParentNav] =  useState(null)


  return (
<AnimatePresence>
    <motion.div 
    className={styles.mobileNavCtn}
    variants={container}
    initial="hidden"
    animate="visible"
    exit={{ opacity: 0 }}
  >

    {parentNav !== null &&  <div className={styles.menuBack} onClick={()=> setParentNav(null)}> <GoChevronLeft/> Back</div>}
   


 { parentNav === null &&  <ul>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/'>Home</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/'>About TIP</Link> </motion.li>
        <motion.li variants={item}> <Link href='' onClick={()=> setParentNav('about')}>Our Team <span><GoChevronRight/></span> </Link> </motion.li>
        <motion.li variants={item}> <Link href=''  onClick={()=> setParentNav('services')}>Services <span><GoChevronRight/></span> </Link> </motion.li>
        {/* <motion.li variants={item}> <Link href=''  onClick={()=> setParentNav('resources')}>Resources <span><GoChevronRight/></span> </Link> </motion.li> */}
        <motion.li variants={item}> <Link href='/'  onClick={()=> setParentNav('investor')}>Investor Relation <span><GoChevronRight/></span> </Link> </motion.li>
        {/* <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/career'>Career</Link> </motion.li> */}
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/experience'>Experience</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/blog'>Blog</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/contact'>Contact Us</Link> </motion.li>
      </ul>
}

{ parentNav === "about" &&  
(
  <>
      <ul>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/board-of-directors'>Board Members</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/management-staffs'>Management
        team</Link> </motion.li>
        {/* <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/about#vm'>Our Vision</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/about#vm'>Our Mission</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/about#goals'>Our Goals</Link> </motion.li> */}
      </ul>
      {/* <ul>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/professionalism'>Professionalism</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/innovation'>Innovation</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/commitment'>Commitment Safety Compliance</Link> </motion.li>
  
      </ul> */}
      {/* <ul>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/employment-policy'>Employment Policy</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/safety-policy'>Safety Policy</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/enviromental-policy'>Environmental Policy</Link> </motion.li>
  
      </ul> */}
   
    </>
    )
}
      
{ parentNav === "services" && (
<div>
<ul>
<li><h3 className={styles.navTitle}>Waste Management Services</h3></li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/hazardous-waste-incineration'>Hazardous Waste Incineration </Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/asbestos-management'>Asbestos Management </Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/wastewater-treatment-systems'>Wastewater Treatment Systems</Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/e-waste-recycling'>E-Waste Processing</Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/thermal-desorption'>Thermal Desorption Unit </Link> </motion.li>ß
  </ul>
<ul>
<li><h3 className={styles.navTitle}>Industrial Cleaning Services</h3></li>

        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/fpso-sludge-evacuation'>Tank/FPSO/FSO Sludge Evacuation</Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/tank-and-vessel-cleaning'>Tank and Vessel Cleaning</Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/boiler-and-heat-exchanger-cleaning'>Boiler & Heat Exchanger Cleaning </Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/jetting-and-surface-preparation'>Jetting and Surface preparation</Link> </motion.li>
        <motion.li variants={item}> <Link onClick={()=> toggle(false)} target='_blank' href='https://www.initiatesgroup.com/pipe-and-drainage-cleaning'>Pipe and Drainage Cleaning </Link> </motion.li>
  </ul>
  </div>
)
}
      
{ parentNav === "investor" &&  <ul >
         <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/investors-contact'>Investor Contact</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/sec-financial-filling'>Disclosure (sec filings)</Link> </motion.li>

      </ul>
}
      
{ parentNav === "resources" &&  <ul >
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/equipment/industrial-cleaning-equipment'>Industrial Cleaning Equipment</Link> </motion.li>
        <motion.li onClick={()=> toggle(false)} variants={item}> <Link href='/equipment/waste-management-equipment'>Waste Management Equipment</Link> </motion.li>

      </ul>
}
{/*       
{
  parentNav === null && <motion.div variants={item} className={styles.countries}>
        <a href='https://initiatesgroup.ng' target='_blank' nofollow="true" className= {styles.country}>
          <div className={styles.image}> <Image src='/images/Nigeria-flag.png' alt='Nigeria Flag' fill /> </div>
          <span>Nigeria</span>
          <GoArrowUpRight/>
        </a>
        <a href='https://initiatesgroup.ug' target='_blank' nofollow="true"  className= {styles.country}>
          <div className={styles.image}> <Image src='/images/Uganda-flag.png' alt='Uganda Flag' fill /> </div>
          <span>Uganda</span>

          <GoArrowUpRight/>
        </a>
      </motion.div>
} */}
     
    </motion.div>
  </AnimatePresence>
  )
}

export default MobileNav
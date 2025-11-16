"use client";

import React, { useState } from 'react';
import styles from "./navigation.module.css";
import Image from 'next/image';
import Link from 'next/link';
import { ButtonPrimary } from '../button/Button';
import { FaAngleDown } from "react-icons/fa6";

import { AboutDropDown, InvestorDropDown, ServicesDropdown, ResourcesDropDown } from '../dropDowns/Dropdown';

import { AnimatePresence, motion } from 'framer-motion';
import MobileNav from '../mobileNav/MobileNav';

function Navigation() {
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [investorDropdown, setInvestorDropdown] = useState(false);
  const [resourcesDropdown, setResourcesDropdown] = useState(false);
  const [mobileNavToggle, setMobileNavToggle] = useState(false);

  const handleMouseEnter = (dropdownSetter) => {
    dropdownSetter(true);
  };

  const handleMouseLeave = (dropdownSetter) => {
    dropdownSetter(false);
  };

  const toggleMobileNav = () => {
    setMobileNavToggle(!mobileNavToggle);
  };

  return (
    <AnimatePresence>
      <div className={styles.navigation}>
        <Link href="/" className={styles.logo}>
          <Image src='/images/The-initiates-group-logo-white.png' alt='The Initiates Group Logo' fill />
        </Link>

        <div className={styles.links}>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About TIP</Link></li>

            <li 
              onMouseEnter={() => handleMouseEnter(setAboutDropdown)}
              onMouseLeave={() => handleMouseLeave(setAboutDropdown)}
            >
              {/* <Link  href="/about"> */}
              <span className={styles.navDropdown}>Our Team
                <motion.span initial={{ rotate: 0 }} animate={{ rotate: aboutDropdown ? 180 : 0 }} transition={{ duration: .2 }}>
                  <FaAngleDown />
                </motion.span>
              </span>
              {aboutDropdown && (
                <AboutDropDown
                  onMouseEnter={() => handleMouseEnter(setAboutDropdown)}
                  onMouseLeave={() => handleMouseLeave(setAboutDropdown)}
                />
              )}

{/* </Link> */}
            </li>

            {/* <li
              onMouseEnter={() => handleMouseEnter(setServicesDropdown)}
              onMouseLeave={() => handleMouseLeave(setServicesDropdown)}
            >
              <span className={styles.navDropdown}>Services
                <motion.span initial={{ rotate: 0 }} animate={{ rotate: servicesDropdown ? 180 : 0 }} transition={{ duration: .2 }}>
                  <FaAngleDown />
                </motion.span>
              </span>
              {servicesDropdown && (
                <ServicesDropdown
                  onMouseEnter={() => handleMouseEnter(setServicesDropdown)}
                  onMouseLeave={() => handleMouseLeave(setServicesDropdown)}
                />
              )}
            </li> */}

            {/* RESOURCES */}

            {/* <li
              onMouseEnter={() => handleMouseEnter(setResourcesDropdown)}
              onMouseLeave={() => handleMouseLeave(setResourcesDropdown)}
            >
              <span className={styles.navDropdown}>Resources
                <motion.span initial={{ rotate: 0 }} animate={{ rotate: resourcesDropdown ? 180 : 0 }} transition={{ duration: .2 }}>
                  <FaAngleDown />
                </motion.span>
              </span>
              {resourcesDropdown && (
                <ResourcesDropDown
                  onMouseEnter={() => handleMouseEnter(setResourcesDropdown)}
                  onMouseLeave={() => handleMouseLeave(setResourcesDropdown)}
                />
              )}
            </li> */}
            <li
              onMouseEnter={() => handleMouseEnter(setInvestorDropdown)}
              onMouseLeave={() => handleMouseLeave(setInvestorDropdown)}
            >
              <span className={styles.navDropdown}>Investor Relation
                <motion.span initial={{ rotate: 0 }} animate={{ rotate: investorDropdown ? 180 : 0 }} transition={{ duration: .2 }}>
                  <FaAngleDown />
                </motion.span>
              </span>
              {investorDropdown && (
                <InvestorDropDown
                  onMouseEnter={() => handleMouseEnter(setInvestorDropdown)}
                  onMouseLeave={() => handleMouseLeave(setInvestorDropdown)}
                />
              )}
            </li>

            {/* <li><Link href="/career">Career</Link></li> */}
            <li><Link href="/experience">Experience</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>

        <div className={styles.contactCtn}>
          {/* <div className={styles.countries}>
            <a href='https://initiatesgroup.ng' target='_blank'>
                <div className={styles.country}><Image src='/images/Nigeria-flag.png' width={18} height={18} alt='Nigeria Flag'></Image> </div>
                NG
            </a>
            <a href='https://initiatesgroup.ug' target='_blank'>
              <div className={styles.country}><Image src='/images/Uganda-flag.png' width={18} height={18} alt='Uganda Flag'></Image> </div>
              UG
            </a>
          
          </div> */}
          <ButtonPrimary btnUrl={'/contact'} btnText={'Contact us'} />
        </div>

        <div className={styles.mobileNavMenu} onClick={toggleMobileNav}>
          <span>{mobileNavToggle ? "Close" : "Menu"}</span>
        </div>
      </div>

      {mobileNavToggle && <MobileNav toggle={setMobileNavToggle} />}
    </AnimatePresence>
  );
}

export default Navigation;

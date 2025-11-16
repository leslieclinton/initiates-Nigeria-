import Link from 'next/link'
import styles from './dropdown.module.css'
import Image from 'next/image';

import { motion, AnimatePresence } from "framer-motion"

export const AboutDropDown = ({toggle})=>{
    return (
        <AnimatePresence>
        <motion.div 
        initial={{ opacity: 0, y: 20}}
        animate={{ opacity:1, y: 0 }}
        exit={{y: 20, opacity: 0}}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          duration: .5
        }}
       className={styles.aboutDdCtn}>
            <div className={styles.aboutContent}>
                <div>
                    {/* <h3>The Initiates</h3> */}
                    <ul>
                        {/* <li> <Link href= "/about"> Board members</Link> </li> */}
                        <li > <Link href= "/board-of-directors">Board Members</Link> </li>
                        <li> <Link href= "/management-staffs"> Management team</Link> </li>
                    </ul>      
                </div>
                {/* <div>
                    <h3>Core Business Value</h3>
                    <ul>
                        <li> <Link href= "/professionalism"> Professionalism</Link> </li>
                        <li > <Link href= "/innovation"> Innovation</Link> </li>
                        <li> <Link href= "/commitment"> ⁠Commitment Safety <br/> Compliance</Link> </li>
                    </ul>      
                </div> */}
                {/* <div>
                    <h3>Policy</h3>
                    <ul>
                        <li> <Link href= "/employment-policy"> Employment Policy</Link> </li>
                        <li > <Link href= "/safety-policy">⁠Safety Policy</Link> </li>
                        <li> <Link href= "/enviromental-policy"> Environmental Policy</Link> </li>
                    </ul>      
                </div> */}
          
            </div>
            {/* <div className={styles.aboutImage}>
                <Image src='/images/about-dropdown-image.jpg' alt='About Us Image' fill></Image>
            </div> */}
        </motion.div>
        </AnimatePresence>
    )
}

export const InvestorDropDown = ()=>{
    return (
        <AnimatePresence>
        <motion.div 
        initial={{ opacity: 0, y: 20}}
        animate={{ opacity:1, y: 0 }}
        exit={{y: 20, opacity: 0}}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          duration: .5
        }}
       className={styles.investorDdCtn}>
            <div className={styles.aboutContent}>
            {/* <h3>INVESTOR RELATIONS</h3> */}
            <ul>
                <li> <Link href= "/investors-contact"  onClick={()=> toggle(false)}> Investor Contact</Link> </li>
                {/* <li> <Link href= "/corporate-goverance"  onClick={()=> toggle(false)}> Corporate Governance</Link> </li>
                <li> <Link href= "/growth-strategy"  onClick={()=> toggle(false)}>Growth Strategy (Current Strategy)</Link> </li> */}
                <li> <Link href= "/sec-financial-filling"  onClick={()=> toggle(false)}> Disclosure (sec filings)</Link> </li>
                {/* <li> <Link href= "/strategic-alliance"  onClick={()=> toggle(false)}> Strategic Alliance</Link> </li> */}
            </ul>
            </div>

        </motion.div>
        </AnimatePresence>
    )
}

// RESOURCES
export const ResourcesDropDown = ()=>{
    return (
        <AnimatePresence>
        <motion.div 
        initial={{ opacity: 0, y: 20}}
        animate={{ opacity:1, y: 0 }}
        exit={{y: 20, opacity: 0}}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          duration: .5
        }}
       className={styles.resourceDdCtn}>
            <div className={styles.aboutContent}>
            {/* <h3>INVESTOR RELATIONS</h3> */}
            <ul>
                <li> <Link href= "/equipment/industrial-cleaning-equipment"  onClick={()=> toggle(false)}> Industrial Cleaning Equipment</Link> </li>
                <li> <Link href= "/equipment/waste-management-equipment"  onClick={()=> toggle(false)}> Waste Management Equipment</Link> </li>
            </ul>
            </div>

        </motion.div>
        </AnimatePresence>
    )
}

export const ServicesDropdown = ()=>{
    return (
        <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20}}
          animate={{ opacity:1, y: 0 }}
          exit={{y: 20, opacity: 0}}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            duration: .5
          }}
        className={styles.serviceDdCtn}>
            <div className={styles.serviceContent}>
                <div className={styles.serviceContentLink}>
                    <ul>
                        <li><h3>Industrial Cleaning Services</h3></li>
                        <li> <Link target='_blank' href= "https://www.initiatesgroup.com/fpso-sludge-evacuation"  > Tank/FPSO/FSO Sludge Evacuation</Link> </li>
                        <li> <Link target='_blank' href= "https://www.initiatesgroup.com/tank-and-vessel-cleaning" > Tank and Vessel Cleaning</Link> </li>
                        <li> <Link  target='_blank' href= "https://www.initiatesgroup.com/boiler-and-heat-exchanger-cleaning" >Boiler & Heat Exchanger Cleaning </Link> </li>
                        <li> <Link  target='_blank' href= "https://www.initiatesgroup.com/jetting-and-surface-preparation" >Jetting and Surface preparation</Link> </li>
                        <li> <Link  target='_blank' href= "https://www.initiatesgroup.com/pipe-and-drainage-cleaning" >Pipe and Drainage Cleaning</Link> </li>
                    </ul>
                    <ul>
                        <li><h3>Waste Management Services</h3></li>
                        <li> <Link target='_blank' href= "https://www.initiatesgroup.com/hazardous-waste-incineration" >Hazardous waste incineration </Link> </li>
                        <li> <Link target='_blank' href= "https://www.initiatesgroup.com/asbestos-management" > Asbestos Management </Link> </li>
                        <li> <Link target='_blank' href= "https://www.initiatesgroup.com/wastewater-treatment-systems" > Wastewater Treatment Systems</Link> </li>
                        <li> <Link target='_blank' href= "https://www.initiatesgroup.com/e-waste-recycling" > E-Waste Processing</Link> </li>
                        <li> <Link target='_blank' href= "https://www.initiatesgroup.com/thermal-desorption" >Thermal Desorption Unit </Link> </li>
                    </ul>
            </div>
            </div>
            <div className={styles.serviceImage}>
                <Image src='/images/PlaceHolder.jpg' alt='About Us Image' fill></Image>
            </div>


        </motion.div>
        </AnimatePresence>
    )
}
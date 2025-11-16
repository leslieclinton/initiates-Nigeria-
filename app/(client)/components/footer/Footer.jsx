import React from 'react';
import styles from './footer.module.css'
import Image from 'next/image';
import Link from 'next/link';
import CountrySwitch from '../countrySwitch/CountrySwitch';
import TradingViewWidget from '../tradingView/TradingView';

import MailerLiteScript from '../mailerLite/MailerLiteScript'

function Footer() {
  return (
   <div className={styles.footer}>
    <div className={styles.footerTop}>
      {/* LOGO */}
      <div className={styles.footerLogo}>
        {/* <div className={styles.footerLogoImage}> <Image fill src='/images/The-initiates-group-logo-white.png' alt='The Initiats logo'/> </div> */}
        <h4>Powered By Innovation and Experience.</h4>
        <CountrySwitch/>

        <div className={styles.tradingView}>
          <TradingViewWidget/>
        </div>

        

      </div>
    {/* LINKS */}
    <div className={styles.footerLinks}>
      {/* <div>
        <span>Our Services</span>
        <ul>
          <li><Link href={'/consultation'}>Consultation</Link></li>
          <li><Link href={'/incineration-service'}>Incineration</Link></li>
          <li><Link href={'/decontamination'}>Decontamination</Link></li>
          <li><Link href={'/e-waste-recycling'}>E-Waste Recycling</Link></li>
          <li><Link href={'/thermal-desorption'}>Thermal Desorption</Link></li>
          <li><Link href={'/waste-management-faciliites'}>Waste Management Facilities</Link></li>
          <li><Link href={'/municapal-solid-waste'}>Municipal Solid Waste</Link></li>
          <li><Link href={'/industrial-cleaning'}>Industrial Cleaning</Link></li>
          <li><Link href={'/onsite-drilling'}>Onsite Drilling Waste Management</Link></li>
        </ul>
      </div> */}
      
      <div>
        <span>Waste Management Services</span>
        <ul>
            <li> <Link target='_blank' href= "https://initiatesgroup.com/hazardous-waste-incineration" >Hazardous waste incineration </Link> </li>
            <li> <Link target='_blank' href= "https://initiatesgroup.com/asbestos-management" > Asbestos Management </Link> </li>
            <li> <Link target='_blank' href= "https://initiatesgroup.com/wastewater-treatment-systems" > Wastewater Treatment Systems</Link> </li>
            <li> <Link target='_blank' href= "https://initiatesgroup.com/e-waste-recycling" > E-Waste Processing</Link> </li>
            <li> <Link target='_blank' href= "https://initiatesgroup.com/thermal-desorption" >Thermal Desorption Unit </Link> </li>
        </ul>
      </div>
      <div>
        <span>Industrial Cleaning Services</span>
        <ul>
            <li> <Link target='_blank' href= "https://initiatesgroup.com/fpso-sludge-evacuation"  > Tank/FPSO/FSO Sludge Evacuation</Link> </li>
            <li> <Link target='_blank' href= "https://initiatesgroup.com/tank-and-vessel-cleaning" > Tank and Vessel Cleaning</Link> </li>
            <li> <Link  target='_blank' href= "https://initiatesgroup.com/boiler-and-heat-exchanger-cleaning" >Boiler & Heat Exchanger Cleaning </Link> </li>
            <li> <Link  target='_blank' href= "https://initiatesgroup.com/jetting-and-surface-preparation" >Jetting and Surface preparation</Link> </li>
            <li> <Link  target='_blank' href= "https://initiatesgroup.com/pipe-and-drainage-cleaning" >Pipe and Drainage Cleaning</Link> </li>
        </ul>
      </div>
      {/* <div>
        <span>Investor Relations</span>
        <ul>
          <li><Link href={'/'}>Investors Contact</Link></li>
          <li><Link href={'/'}>Growth Strategy</Link></li>
          <li><Link href={'/'}>Corporate Governance</Link></li>
          <li><Link href={'/'}>SEC Filings</Link></li>
          <li><Link href={'/'}>Strategic Alliance</Link></li>
          <li><Link href={'/'}>Waste Management Facilities</Link></li>
        </ul>
      </div> */}

      <div>
        <span>The Initiates</span>
        <ul>
          <li><Link href={'/about'}>About Initiates</Link></li>
          {/* <li><Link href={'/'}>Board of Directors</Link></li> */}
          {/* <li><Link href={'/'}>Management Staff</Link></li> */}
          <li><Link target='_blank' href={'https://initiatesgroup.com/occupational-health-policy'}>Occupational Health Policy</Link></li>
          <li><a target='_blank' href={'https://initiatesgroup.com/safety-policy'}>Safety Policy</a></li>
          <li><a target='_blank' href={'https://initiatesgroup.com/enviromental-policy'}>Environmental Protection Policy</a></li>
          <li><a target='_blank' href={'https://initiatesgroup.com/quality-control-policy'}>Quality Control Policy</a></li>
          <li><a target='_blank' href={'https://initiatesgroup.com/local-content-policy'}>Local Content Policy</a></li>
          <li><a target='_blank' href={'https://initiatesgroup.com/career'}>Careers</a></li>
          <li><Link href={'/blog'}>Blog</Link></li>
        </ul>
      </div>
    </div>
   

    <div className="ml-embedded" data-form="AjV1ce"></div>
      
    </div>
    <div className={styles.footerBottom}>
      <ul className={styles.footerSocial}>
        
       <li><a href="https://www.instagram.com/theinitiatesplc" target='_black'><Image src='/images/IG.svg' height={40} width={40} responsive = "true" alt='Instagram'/></a> </li> 
      <li><a href="https://facebook.com/theinitiatesplc" target='_black'><Image src='/images/FB.svg' height={40} width={40} responsive = "true" alt='Instagram'/></a>   </li>
       <li><a href="https://www.linkedin.com/company/the-initiates-plc" target='_black'> <Image src='/images/LINKEDIN.svg' height={40} width={40} responsive = "true" alt='Instagram'/></a> </li>
       <li><a href="https://www.youtube.com/@theinitiatesplc494" target='_black'><Image src='/images/YOUTUBE.svg' height={40} width={40} responsive = "true" alt='Instagram'/></a> </li> 
      </ul>
      <span className={styles.footerCopy}>&copy; THE INITIATES GROUP </span>
    </div>


   </div>
  )
}

export default Footer
import React from 'react';
import styles from './style.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import Image from 'next/image';

function page() {
  return (
    <div>
           <ServicesHeader title='Safety Policy' />
           <main className={styles.policy}>
            <div className={styles.policyImage}>

                <Image src='/images/safety.jpg' alt='employment-policy' fill responsive="true"/>

            </div>
            <div className={styles.policyContent}>
                <p>
                Safety of our entire resources including our staff, assets, clients, and the public is one of TIG’s driving commitments and are integrated in all our operations. In this regard, TIG incorporates detailed risks analysis in project/operation planning; continually strive to incorporate engineered safety in her operations by automating operational systems; limiting personnel direct exposure and introducing robotic systems. 
                </p>
                <p>
                This Policy is centred on three principles of precaution, prevention, and mitigation as a culture of minimizing risks and guaranteeing safety that rests on all personnel from top to the bottom.   This Policy is implemented through;
                </p>
          
            <ul>
                <li>Comprehensive operation planning including emergency and information disclosure;</li>
                <li>Equipment and Personnel competency maintenance and certification; and</li>
                <li>Provision of general and special PPE where necessary and assurance of their use and maintenance.</li>
                
            </ul>  
              <p>
              <b>This Policy is enforced to foster TIG as an innovative company committed to continuous reduction of risk exposure through planning, technology and supervision. </b>
              </p>

            </div>
          

           </main>
    </div>
  )
}

export default page
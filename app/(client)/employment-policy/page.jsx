import React from 'react';
import styles from './style.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import Image from 'next/image';

function page() {
  return (
    <div>
           <ServicesHeader title='Employment Policy' />
           <main className={styles.policy}>
            <div className={styles.policyImage}>

                <Image src='/images/employment-policy.jpg' alt='employment-policy' fill responsive="true"/>

            </div>
            <div className={styles.policyContent}>
                <p>
                The Initiates Plc recognizes that her major resource includes not just the personnel, but the experience they possess. TIP so, strives to engage Trainable personnel, promote personnel exposure and training, and retains personnel based on performance. TIP believes in equality for all, and so offers employment with no regards to religion, health, race/tribe or gender.
            </p>
            <p>
                Therefore our recruiting processing is transparent, well publicized and reliable. Every new staff is given 6months opportunity to integrate and imbibe the culture of the company with supports like inductions, opportunity to exhibit weakness/ needs for assistance. The Company is committed to:
            </p>

            <ul>
                <li>Recruiting persons with initiative and open to development;</li>
                <li>Creating environment for development, and excellent performance; and</li>
                <li>Developing personnel for quality professional service</li>
                <li>This policy is secured on sufficient provision of benefit and reward, transparency and sensitivity however; employment in the company is secured with performance and obedience to Company Policies and Rules. </li>
                
            </ul>  
            </div>
          

           </main>
    </div>
  )
}

export default page
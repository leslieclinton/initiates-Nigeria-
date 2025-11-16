import React from 'react';
import styles from './style.module.css'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import Image from 'next/image';

function page() {
  return (
    <div>
           <ServicesHeader title='Corporate Quality and Enviromental Protection Policy Statement' />
           <main className={styles.policy}>
              <div className={styles.policyImage}>

                  <Image src='/images/enviroment.jpg' alt='employment-policy' fill responsive="true"/>

              </div>
              <div className={styles.policyContent}>
                  <p>
                  The Initiates Group is committed to ensuring environmental stability for the coexistence of man and industry. The principles of TIG Policy on environmental protection include:         
                  </p>
                
              <ul>
                  <li>Custody management and mitigation of industry externalities; </li>
                  <li>Decontamination and minimization of environmental degradation; and </li>
                  <li>Recovery and minimization of depletion of ecological resources. </li>
              </ul>

                  <p>
                  By this Policy, TIG demonstrates that the objective of her existence is beyond commercial and includes humanity. In congruent to this, TIG implements this Policy through:        
                  </p>
                
              <ul>
                  <li>Bottom-to-Top monitoring and reporting; </li>
                  <li>Compliance to regulatory control instruments and maintenance of high ethical standards; and</li>
                  <li>Continually focusing on bespoke solution to ensure integration of environmental determinants. </li>
              </ul>  
              </div>
    
           </main>
    </div>
  )
}

export default page
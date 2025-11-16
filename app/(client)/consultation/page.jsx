import React from 'react'
import ServicesHeader from '../components/servicesHeader/ServicesHeader';
import styles from './consultation.module.css'
import Image from 'next/image';
import LogoCarousel from '../components/logoCarousel/LogoCarousel';


function page() {
  return (
    <div>
        <ServicesHeader title={"Consultation Services"}/>

        <main className={styles.consultation}>
          <h2 className={styles.title}>The Initiates Plc, offers professional waste management consultancy services to her clients which is aimed at improving cost, process effectiveness, quality and regulatory compliance.</h2>
       
        <section className={styles.consultationServices}>
        <div className={`${ styles.consultationService} ${styles.consultationService1}`}>
        <div className={styles.consultationCard}>
              <span className={styles.number}> 01</span>
              <h3>Contaminated Land Investigation and Remediation Planning</h3>
              <p>We undertake investigations of contaminated site which includes ground water and surface water quality assessment, soil quality assessment to determine which remedial works would be required to make the site safe for use.
              </p>
            </div>

          </div>
          <div className={`${ styles.consultationService} ${styles.consultationService2}`}>
            <div className={styles.consultationCard}>
              <span className={styles.number}> 02</span>
              <h3>Waste Auditing & Strategy Development</h3>
              <p>We conduct audits for clients to characterize and classify waste yield for effective management.  TIP uses the result of audits to develop simple management matrix aimed at compliance, cost and risks control.</p>
              <p>Our planning strategy focuses on helping clients optimize resource through improved and environmentally sound material flow cycle taking absolute recognition of the environmental, social and technological situations. We plan and develop waste management strategies for Organisations, Municipalities, State and Regional Governments.</p>
            </div>

          </div>
          <div className={`${ styles.consultationService} ${styles.consultationService3}`}>
            <div className={styles.consultationCard}>
              <span className={styles.number}> 03</span>
              <h3>Trans-boundary Movement of Waste</h3>
              <p>We develop all necessary documentation for our clients (including local permit and the receiving country permit) in line with Federal Ministry of Environment (FMEV) regulations, the importing countries regulation and Basel Convention for Trans-boundary movement of waste.  TIP Services in this regard include:</p>

              <ul>
                <li> 
                  <Image src='/images/check.svg' height={30} width={30} responsive="true" alt='Check Icon' /> 
                  <span>Documentation including development of packaging procedures</span>
                  </li>
                <li> 
                  <Image src='/images/check.svg' height={30} width={30} responsive="true" alt='Check Icon' /> 
                  <span>Sourcing of Offshore Facility</span>
                  </li>
                <li> 
                  <Image src='/images/check.svg' height={30} width={30} responsive="true" alt='Check Icon' /> 
                  <span>Sourcing of shipping company and Route planning</span>
                  </li>
              </ul>
            </div>

          </div>
        </section>
         
        <section> 
          <LogoCarousel/>
        </section>
        </main>


    </div>
  )
}

export default page
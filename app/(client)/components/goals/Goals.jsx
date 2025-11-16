import React from 'react';
import styles from './goals.module.css'

function Goals() {
  return (
    <section className={styles.goalsContainer}>
    <div className={styles.goalsImage}></div>
    <div className={styles.goalsContent}>
      <h2>The Initiates Goals</h2>
      <div className={styles.goalsList}>
        <div className={styles.goal} >
          <div className={styles.goalNumber}> <span>01</span></div>
         <p>Continually support sustainable production and consumption through industrial cleaning and waste management services.</p>
        </div>
        <div className={styles.goal} >
          <div className={styles.goalNumber}><span>02</span></div>
         <p>Provide efficient waste management services through integrated facility and workforce in secured environment.</p>
        </div>
        <div className={styles.goal} >
          <div className={styles.goalNumber}><span>03</span></div>
         <p>Adequately reward our stakeholders and maintain enduring corporate image.</p>
        </div>
          
      </div>
    </div>
  </section>
  )
}

export default Goals
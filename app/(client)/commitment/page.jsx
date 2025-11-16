import React from 'react';
import styles from './styles.module.css';

function Page() {
  return (
    <div className={styles.container}> 
      <div className={styles.image}>
        <video src="/images/commitment.mp4" autoPlay loop muted className={styles.video} />
      </div>
    </div>
  );
}

export default Page;

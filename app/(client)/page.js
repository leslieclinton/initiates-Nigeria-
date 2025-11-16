import React from 'react';
import BoardOfDirectors from './components/boardOfDirectors/BoardOfDirectors';
import AboutComponent from './components/AboutComponent/AboutComponent';
import ServicesHeader from './components/servicesHeader/ServicesHeader';
import  styles from './page.module.css'



function page() {
  return (
    <div>
      <ServicesHeader title='THE INITIATES PLC'/>
      <div className={styles.heading}> <h2>Board Of Directors</h2> </div>
    <BoardOfDirectors/>

    <AboutComponent/>

    </div>
  )
}

export default page
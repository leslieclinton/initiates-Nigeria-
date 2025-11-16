// "use client"
import styles  from './button.module.css'
import Link from 'next/link'
import { FaArrowRight } from "react-icons/fa6";


// PRIMARY BUTTON
export const ButtonPrimary = ({btnUrl, btnText })=> {
  return (
    <Link className={styles.btn} href={btnUrl}>{btnText} <span><FaArrowRight/> </span></Link>
  )
}

// PLAIN BUTTON
export const ButtonPlain = ({btnUrl, btnText })=>{
  return (
    <Link className={styles.btnPlain} href={btnUrl}>{btnText} <span><FaArrowRight/> </span></Link>
  )
}
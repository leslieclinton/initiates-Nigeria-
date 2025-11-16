import React from 'react';
import styles from './recentBlogPost.module.css'
import Link from 'next/link';
import Image from 'next/image';



function RecentBlogPost({title, category, date, image, blogUrl}) {
  return (
    <Link href={blogUrl} className={styles.recentPost}>
      <div className={styles.blogImage}>   
              <Image src={image} height={500} width={500} responsive="true" alt= {title}/>
      </div>
        <div className={styles.recentPostTexts}>
            <span>{category}</span>
            <h3>{title}</h3>
            <p>{date}</p>
        </div>
    </Link>
  )
}

export default RecentBlogPost
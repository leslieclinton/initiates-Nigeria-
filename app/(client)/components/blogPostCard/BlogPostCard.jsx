import React from 'react';
import styles from './blogPostCard.module.css';
import Link from 'next/link';
import Image from 'next/image';

function BlogPostCard({blogCardImage, blogCardTitle, blogCardDate, blogCardCategory, blogCardLink}) {
  return (

<Link href={blogCardLink}  className={styles.blogPost}>
        <div className={styles.blogPostImage}><Image src={blogCardImage} alt={blogCardTitle} height={500} width={500} responsive="true"/> </div>
        <div className={styles.blogPostTexts}>
            <span>{blogCardCategory}</span>
            <h3>{blogCardTitle}</h3>
            <p>{blogCardDate}</p>
        </div>

    </Link>
  )
}

export default BlogPostCard
"use client";

import { useEffect, useState } from "react";
import styles from "./latestBlogPost.module.css";
import Link from "next/link";
import Image from "next/image";
import { client } from '../../../../sanity/lib/client';
import imageUrlBuilder from "@sanity/image-url";

// Set up the image builder for Sanity
const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

export default function LatestBlogPost() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchRecentPost() {
      const query = `*[_type == "blog"] | order(_createdAt desc) [0...3] {
        title,
        mainImage,
        publishedAt,
        "currentSlug": slug.current
      }`;

      const data = await client.fetch(query);
      setPosts(data);
    }

    fetchRecentPost();
  }, []);

  return (
    <section className={styles.blogSnippets}>
      {posts.map((post) => (
        <Link key={post.currentSlug} href={`/blog/${post.currentSlug}`} className={styles.blog}>
          <div className={styles.blogImage}>
            <Image 
              src={urlFor(post.mainImage).url()} 
              alt={post.title} 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className={styles.blogContent}>
            <span>Updates</span>
            <h3>{post.title}</h3>
            <p>{new Date(post.publishedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</p>
          </div>
        </Link>
      ))}
    </section>
  );
}

'use client'
import React, { useEffect, useState } from 'react';
import styles from './blog.module.css';
import { client } from '../../../sanity/lib/client';
import BlogPostCard from '../components/blogPostCard/BlogPostCard';
import RecentBlogPost from '../components/recentBlogPost/RecentBlogPost';
import imageUrlBuilder from '@sanity/image-url';
import format from 'date-fns/format';

// Set up the image builder for Sanity
const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

export default function Page() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      const query = `*[_type == "blog" && (country == "general" || country == "nigeria")] | order(publishedAt desc) {
                      title,
                      mainImage,
                      publishedAt,
                      "slug": slug.current,
                      categories[]->{
                        title
                      }
                    }
                    `;
      const fetchedData = await client.fetch(query);
      setData(fetchedData);
      setLoading(false); // Set loading to false once data is fetched
    };

    getData();
  }, []); // Empty dependency array to run only once on mount

  if (loading) {
    return <div>Loading...</div>; // Show a loading state while fetching data
  }

  return (
    <div className={styles.blog}>
      <div className={styles.recentPosts}>
        {data.slice(0, 2).map((post) => (
          <RecentBlogPost
            key={post.slug}
            title={post.title}
            category={post.categories?.map((category) => category.title).join(', ') || 'Uncategorized'}
            date={format(new Date(post.publishedAt), 'dd MMMM yyyy')}
            image={urlFor(post.mainImage).url()}
            blogUrl={`/blog/${post.slug}`}
          />
        ))}
      </div>

      <div className={styles.blogPosts}>
        {data.slice(2).map((post) => (
          <BlogPostCard
            key={post.slug}
            blogCardTitle={post.title}
            blogCardImage={urlFor(post.mainImage).url()}
            blogCardDate={format(new Date(post.publishedAt), 'dd MMMM yyyy')}
            blogCardCategory={post.categories?.map((category) => category.title).join(', ') || 'Uncategorized'}
            blogCardLink={`/blog/${post.slug}`}
          />
        ))}
      </div>
    </div>
  );
}

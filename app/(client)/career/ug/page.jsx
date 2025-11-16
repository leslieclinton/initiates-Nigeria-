'use client'; // Add this line at the top to specify it's a client component

import React, { useEffect, useState } from 'react';
import styles from '../careerPage.module.css';
import Link from 'next/link';
import { BiErrorCircle } from 'react-icons/bi';
import { client } from '../../../../sanity/lib/client';

export default function JobPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getJobs = async () => {
      const query = `*[_type == "jobListing" && country == "uganda"] {
        title,
        jobStatus,
        "slug": slug.current,
        shortDescription,
        postedDate
      }`;

      const data = await client.fetch(query);
      setJobs(data);
      setLoading(false); // Set loading to false once data is fetched
    };

    getJobs();
  }, []); // Run only once on component mount

  if (loading) {
    return <div>Loading...</div>; // Optional: Display a loading state
  }

  return (
    <div className={styles.careerCtn}>
      <h1>Job Vacancies in Uganda</h1>
      <div className={styles.cards}>
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job.slug} className={styles.card}>
              {job.jobStatus === 'available' ? null : (
                <span className={styles.status}>{job.jobStatus}</span>
              )}
              <h2>{job.title}</h2>
              <p>{job.shortDescription}</p>
              <span className={styles.date}>
                {new Date(job.postedDate).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              <Link href={`/career/ug/${job.slug}`}>See more details</Link>
            </div>
          ))
        ) : (
          <section className={styles.noJob}>
            <BiErrorCircle />
            <h2>No vacancies at the moment, check back soon.</h2>
          </section>
        )}
      </div>
    </div>
  );
}

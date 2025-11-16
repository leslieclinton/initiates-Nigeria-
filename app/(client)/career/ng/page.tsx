'use client'

import React, { useEffect, useState } from 'react';
import styles from '../careerPage.module.css';
import Link from 'next/link';
import { BiErrorCircle } from 'react-icons/bi';
import { client } from '../../../../sanity/lib/client';
import BreadCrumb from '../../components/breadcrumb/BreadCrumb';

export default function JobPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getJobs = async () => {
      const query = `*[_type == "jobListing" && country == "nigeria"] {
        title,
        jobStatus,
        "slug": slug.current,
        shortDescription,
        postedDate,
        country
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
      <BreadCrumb />

      <h1>Job Vacancies in Nigeria</h1>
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
              <Link href={`/career/ng/${job.slug}`}>See more details</Link>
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

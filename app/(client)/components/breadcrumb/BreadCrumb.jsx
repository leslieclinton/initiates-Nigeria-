"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Breadcrumbs.module.css';

const Breadcrumbs = () => {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter((seg) => seg);

  return (
    <nav aria-label="breadcrumb" className={styles.breadcrumbs}>
      <ol className={styles.breadcrumbList}>
        {pathSegments.map((seg, index) => {
          const href = '/' + pathSegments.slice(0, index + 1).join('/');
          const isLast = index === pathSegments.length - 1;
          let label = seg.replace(/-/g, ' ');

          // Check if the current page is the job details page and modify the label
          if (isLast && pathSegments.length === 3) {
            label = 'Job details';
          }

          return (
            <li key={href} className={styles.breadcrumbItem}>
              {!isLast ? (
                <Link href={href} className={styles.breadcrumbLink}>
                  {label}
                </Link>
              ) : (
                <span className={styles.breadcrumbCurrent}>{label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;

import { PortableText } from '@portabletext/react';
import styles from './customPortableText.module.css'; // Example CSS Module
import Image from 'next/image';

const customComponents = {
  types: {
    image: ({ value }) => (
      <Image
        className={styles.portableTextImage}
        src={value.asset.url}
        alt={value.alt || ' '}
      />
    ),
  },
  block: {
    h1: ({ children }) => <h1 className={styles.heading1}>{children}</h1>,
    h2: ({ children }) => <h2 className={styles.heading2}>{children}</h2>,
    h3: ({ children }) => <h2 className={styles.heading3}>{children}</h2>,
    h4: ({ children }) => <h2 className={styles.heading4}>{children}</h2>,
    h5: ({ children }) => <h2 className={styles.heading5}>{children}</h2>,
    normal: ({ children }) => <p className={styles.paragraph}>{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong className={styles.strong}>{children}</strong>,
    em: ({ children }) => <em className={styles.emphasis}>{children}</em>,
  },
  list: {
    bullet: ({ children }) => <ul className={styles.bulletList}>{children}</ul>,
    number: ({ children }) => <ol className={styles.numberedList}>{children}</ol>,
  },
};

export default function CustomPortableText({ value }) {
  return <PortableText value={value} components={customComponents} />;
}

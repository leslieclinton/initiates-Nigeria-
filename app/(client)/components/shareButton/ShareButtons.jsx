"use client";

import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import styles from './ShareButtons.module.css';

const ShareButtons = ({ url, title }) => {
  const handleShare = (platform) => {
    let shareUrl;

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={styles.shareCtn}>
      <h2>Share:</h2>
    <div className={styles.shareButtons}>
      
      <button className={styles.shareButton} onClick={() => handleShare('facebook')}>
        <FaFacebookF className={styles.shareIcon} />
        <span className={styles.shareText}>Facebook</span>
      </button>
      <button className={styles.shareButton} onClick={() => handleShare('twitter')}>
        <FaTwitter className={styles.shareIcon} />
        <span className={styles.shareText}>Twitter</span>
      </button>
      <button className={styles.shareButton} onClick={() => handleShare('linkedin')}>
        <FaLinkedinIn className={styles.shareIcon} />
        <span className={styles.shareText}>LinkedIn</span>
      </button>
    </div>
    </div>
  );
};

export default ShareButtons;

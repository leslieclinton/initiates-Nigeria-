import React from 'react';
import styles from './youtubeVideo.module.css'; // Adjust the path as needed

const YoutubeVideo = ({videoSrc}) => {
  return (
    <div className={styles.videoContainer}>
      <iframe
        width="560"
        height="315"
        src={videoSrc}// Replace with your video ID
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default YoutubeVideo;

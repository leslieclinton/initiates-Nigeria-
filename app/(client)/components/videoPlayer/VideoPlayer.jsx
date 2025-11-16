"use client"

import React, { useRef, useState } from 'react';
import styles from './videoplayer.module.css'
import Image from 'next/image';


function VideoPlayer() {
    const videoRef = useRef(null);
    const [showControls, setShowControls] = useState(false);
  
    const handlePlay = () => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0; // Restart video
        videoRef.current.controls = true; // Show controls
        videoRef.current.play();
        setShowControls(true);
      }
    };
  
  return (
    <div className={styles.videoContainer}> 
            <video
               ref={videoRef}
              className={styles.video}
              src= "/videos/Waste-Video-3.mp4"
              autoPlay
              loop
              muted
              playsInline/>

              {!showControls && (<div className={styles.playBtn} onClick={handlePlay}> <Image src='/images/play-icon.svg' height={80} width={80} alt='Play Button'/> </div>)}

              
          </div>
  )
}

export default VideoPlayer
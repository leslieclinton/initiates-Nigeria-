"use client";

import React from 'react';

const GoogleMap = ({location}) => {
  return (
    <div style={{ width: '100%', height: '400px' }}>
      <iframe
        src={location}
        width="100%"
        height="100%"
        frameBorder="0"
        style={{ border: 0 }}
        allowFullScreen=""
        aria-hidden="false"
        tabIndex="0"
      ></iframe>
    </div>
  );
};

export default GoogleMap;

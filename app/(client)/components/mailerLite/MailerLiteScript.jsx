"use client";

import { useEffect } from 'react';

const MailerLiteScript = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.innerHTML = `
      (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
      .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
      n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
      (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
      ml('account', '1037148');
    `;
    document.body.appendChild(script);
  }, []);

  return null;
};

export default MailerLiteScript;

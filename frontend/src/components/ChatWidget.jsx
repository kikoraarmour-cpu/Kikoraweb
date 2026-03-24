import React, { useEffect } from 'react';

const ChatWidget = () => {
  useEffect(() => {
    // Tawk.to Live Chat Widget
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://embed.tawk.to/_s/v4/app/66c4e4fb45ed2e0e5a8a8888/66c4e4fb45ed2e0e5a8a8888/default/index.js';
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    
    // Add the script to the document
    document.body.appendChild(script);

    // Cleanup function to remove script when component unmounts
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return null; // This component doesn't render anything visible
};

export default ChatWidget;

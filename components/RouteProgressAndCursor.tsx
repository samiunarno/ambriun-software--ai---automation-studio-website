'use client';

import React, { useEffect, useState } from 'react';

export function RouteProgressAndCursor() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent"
    >
      <div
        style={{ transform: `scaleX(${progress})`, transformOrigin: 'left center' }}
        className="h-full w-full bg-gradient-to-r from-[#FD7705] via-[#FC5200] to-[#E64601] transition-transform duration-75"
      />
    </div>
  );
}

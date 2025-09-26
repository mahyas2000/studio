'use client';

import { useEffect, useState } from 'react';

type AnimatedCounterProps = {
  value: number;
  duration?: number;
};

export default function AnimatedCounter({ value, duration = 1000 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    // get the frame-rate
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    let currentFrame = 0;

    const counter = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      // Using ease-out function for a smoother animation
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(value * easedProgress);

      if (currentFrame === totalFrames) {
        clearInterval(counter);
        setCount(value);
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [value, duration]);
  
  return <>{Math.round(count).toLocaleString('en-IN')}</>;
}

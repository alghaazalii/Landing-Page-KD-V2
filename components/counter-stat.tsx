'use client';

import { useEffect, useState } from 'react';

interface CounterStatProps {
  target: number;
  label: string;
  suffix?: string;
  duration?: number;
  highlighted?: boolean;
  isVisible?: boolean;
  delay?: number;
}

export default function CounterStat({
  target,
  label,
  suffix = '',
  duration = 2500,
  highlighted = false,
  isVisible = false,
  delay = 0,
}: CounterStatProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const delayTimeout = setTimeout(() => {
      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / duration;

        if (progress < 1) {
          setCount(Math.floor(progress * target));
          requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };

      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(delayTimeout);
  }, [isVisible, target, duration, delay]);

  return (
    <div
      className={`p-8 rounded-2xl transition-all hover:shadow-lg ${
        highlighted
          ? 'bg-[#2d2f7b] text-white'
          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
      }`}
    >
      <div
        className={`text-4xl lg:text-5xl font-bold mb-2 tabular-nums ${
          highlighted ? 'text-white' : 'text-[#2d2f7b]'
        }`}
      >
        {count}
        {suffix}
      </div>
      <p
        className={`text-sm lg:text-base font-medium ${
          highlighted ? 'text-gray-200' : 'text-gray-600'
        }`}
      >
        {label}
      </p>
    </div>
  );
}

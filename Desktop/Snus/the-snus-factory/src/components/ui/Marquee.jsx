'use client';

import { cn } from '@/lib/utils';

export default function Marquee({ 
  children, 
  className,
  speed = 'default',
  direction = 'left',
  pauseOnHover = false,
}) {
  const speedClasses = {
    slow: 'animate-marquee-slow',
    default: 'animate-marquee',
    fast: '[animation-duration:15s]',
  };

  return (
    <div 
      className={cn(
        "overflow-hidden whitespace-nowrap",
        pauseOnHover && "hover:[&>div]:pause",
        className
      )}
    >
      <div 
        className={cn(
          "inline-block",
          speedClasses[speed],
          direction === 'right' && '[animation-direction:reverse]'
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'default',
  className,
  ...props 
}, ref) => {
  const baseStyles = `
    relative inline-flex items-center justify-center
    font-semibold uppercase tracking-wider
    transition-all duration-300 ease-out-expo
    disabled:opacity-50 disabled:pointer-events-none
    overflow-hidden group
  `;

  const variants = {
    primary: `
      bg-lime-400 text-black
      border border-lime-400
      hover:bg-transparent hover:text-lime-400
    `,
    secondary: `
      bg-transparent text-zinc-100
      border border-zinc-600
      hover:border-zinc-100 hover:bg-zinc-100 hover:text-black
    `,
    ghost: `
      bg-transparent text-zinc-100
      border border-transparent
      hover:text-lime-400
    `,
    danger: `
      bg-transparent text-red-400
      border border-red-400/50
      hover:bg-red-400 hover:text-black
    `,
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    default: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
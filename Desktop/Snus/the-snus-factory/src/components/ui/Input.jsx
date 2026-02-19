'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Input = forwardRef(({ 
  label,
  error,
  className,
  ...props 
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-2">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={cn(
          `w-full bg-dark-800 border border-dark-600
           text-zinc-100 placeholder-zinc-600
           px-4 py-3 font-body text-sm
           transition-colors duration-200
           focus:border-lime-400 focus:ring-1 focus:ring-lime-400/20
           disabled:opacity-50 disabled:cursor-not-allowed`,
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export const Textarea = forwardRef(({ 
  label,
  error,
  className,
  ...props 
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-2">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={cn(
          `w-full bg-dark-800 border border-dark-600
           text-zinc-100 placeholder-zinc-600
           px-4 py-3 font-body text-sm
           transition-colors duration-200
           focus:border-lime-400 focus:ring-1 focus:ring-lime-400/20
           disabled:opacity-50 disabled:cursor-not-allowed
           resize-none`,
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Input;
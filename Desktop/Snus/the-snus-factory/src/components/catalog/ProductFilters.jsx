'use client';

import { cn } from '@/lib/utils';

export default function ProductFilters({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-3 mb-12 border-b border-zinc-800 pb-6">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={cn(
            'px-4 py-2 text-sm font-bold uppercase transition-all duration-200',
            activeCategory === category.id
              ? 'border border-lime-400 text-lime-400'
              : 'border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white'
          )}
        >
          {category.name}
          <span className="ml-2 text-xs opacity-50">({category.count})</span>
        </button>
      ))}
    </div>
  );
}
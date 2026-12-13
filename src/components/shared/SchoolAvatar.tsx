'use client';

import React, { useState } from 'react';
import { getSchoolMonogram, cn } from '@/lib/utils';

const PALETTES = [
  'bg-blue-600 text-white',
  'bg-indigo-600 text-white',
  'bg-emerald-600 text-white',
  'bg-amber-600 text-white',
  'bg-rose-600 text-white',
  'bg-cyan-700 text-white',
  'bg-violet-600 text-white',
  'bg-slate-700 text-white',
];

function pickColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % 997;
  }
  return PALETTES[Math.abs(hash) % PALETTES.length];
}

export function SchoolAvatar({
  name,
  logoUrl,
  size = 'md',
  className,
}: {
  name: string;
  logoUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const sizeClass =
    size === 'sm' ? 'h-8 w-8 text-[10px]' : size === 'lg' ? 'h-12 w-12 text-sm' : 'h-10 w-10 text-xs';

  if (logoUrl && !imgFailed) {
    return (
      <div
        className={cn(
          'shrink-0 overflow-hidden rounded-lg border bg-white p-1 flex items-center justify-center',
          sizeClass,
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt={`${name} logo`}
          className="h-full w-full object-contain"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'shrink-0 rounded-lg font-bold tracking-tight flex items-center justify-center select-none shadow-sm',
        pickColor(name),
        sizeClass,
        className
      )}
      aria-hidden="true"
    >
      {getSchoolMonogram(name)}
    </div>
  );
}

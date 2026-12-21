'use client';

import React from 'react';

interface ProductDescriptionProps {
  description?: string | null;
}

export default function ProductDescription({ description }: ProductDescriptionProps) {
  if (!description?.trim()) {
    return <div className="min-h-[2.25rem]" aria-hidden="true" />;
  }

  return (
    <p className="text-muted-foreground line-clamp-2 min-h-[2.25rem] text-xs leading-relaxed">
      {description}
    </p>
  );
}

'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export default function CartLoadingSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="bg-muted size-20 shrink-0 animate-pulse rounded-xl" />
            <div className="flex-1 space-y-2.5">
              <div className="bg-muted h-5 w-1/2 animate-pulse rounded" />
              <div className="bg-muted h-4 w-1/4 animate-pulse rounded" />
              <div className="bg-muted h-4 w-1/3 animate-pulse rounded" />
            </div>
            <div className="bg-muted h-9 w-24 animate-pulse rounded-lg" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

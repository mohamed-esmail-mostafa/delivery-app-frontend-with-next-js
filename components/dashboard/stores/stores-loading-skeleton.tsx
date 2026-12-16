'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export default function StoresLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 10 }).map((_, index) => (
        <Card key={index} className="overflow-hidden gap-0 p-0">
          <div className="bg-muted h-44 w-full animate-pulse" />
          <CardContent className="space-y-3 p-4">
            <div className="bg-muted h-5 w-3/4 animate-pulse rounded" />
            <div className="bg-muted h-4 w-1/2 animate-pulse rounded" />
            <div className="bg-muted h-4 w-full animate-pulse rounded" />
            <div className="bg-muted h-4 w-2/3 animate-pulse rounded" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

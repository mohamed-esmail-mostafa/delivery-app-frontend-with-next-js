
"use client";

import { Place } from "@/types/places";

import useImports from "@/hooks/use-imports";
import PlaceCard from "./place-card";

interface PlacesGridProps {
  places: Place[];
  onEdit: (place: Place) => void;
}

export default function PlacesGrid({
  places,
  onEdit,
}: PlacesGridProps) {
  const { tPlaces } = useImports();

  if (!places.length) {
    return (
      <div className="rounded-lg border border-dashed p-10 text-center">
        <h3 className="font-semibold">
          {tPlaces("empty.title")}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {tPlaces("empty.description")}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      {places.map((place) => (
        <PlaceCard
          key={place.id}
          place={place}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

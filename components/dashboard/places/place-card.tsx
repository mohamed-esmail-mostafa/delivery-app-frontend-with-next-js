
"use client";

import { Card, CardAction, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, MapPin, Trash2, Eye } from "lucide-react";
import { Place } from "@/types/places";
import useImports from "@/hooks/use-imports";

interface PlaceCardProps {
  place: Place;
  onEdit: (place: Place) => void;
}

export default function PlaceCard({ place, onEdit }: PlaceCardProps) {
  const { tPlaces, isArabic } = useImports();


  const handleDelete = (id: number) => {
    console.log(id);
  }

  return (
    <Card>
      <CardContent className="space-y-4 p-4">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-muted-foreground" />
          <h3 className="font-semibold truncate">{place.name}</h3>
        </div>

        <p className="text-sm text-muted-foreground">
          {tPlaces("card.storeTypes", {
            count: place.storeTypes.length,
          })}
        </p>

        <div className="flex flex-wrap gap-1">
          {place.storeTypes.map((item) => (
            <span
              key={item.storeTypeId}
              className="rounded-md bg-muted px-2 py-1 text-xs"
            >
              {isArabic
                ? item.storeType.name_ar
                : item.storeType.name_en}
            </span>
          ))}

        </div>

        <div className="flex items-center justify-evenly gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onEdit(place)}
          >
            <Pencil className="size-4" />
            {tPlaces("actions.edit")}
          </Button>
          <Button variant="secondary" size="icon-lg" onClick={() => handleDelete(place.id)}><Eye /></Button>
          <Button variant="destructive" size="icon-lg" onClick={() => handleDelete(place.id)}><Trash2 /></Button>
          
        </div>

      </CardContent>
    </Card>
  );
}

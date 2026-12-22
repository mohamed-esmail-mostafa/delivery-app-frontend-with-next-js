
"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import PageHeader from "@/components/ui/page-header";

import usePlaces from "@/hooks/places/use-places";
import useImports from "@/hooks/use-imports";

import { Place } from "@/types/places";

import PlacesGrid from "@/components/dashboard/places/places-grid";
import PlaceDialog from "@/components/dashboard/places/place-dialog";

import { Plus, RefreshCw } from "lucide-react";
import Loading from "@/components/ui/loading";
import CloudinaryDialog from "@/components/common/cloudinary-sheet/cloudinary-sheet";

export default function PlacesPage() {
    const { data = [], isLoading, isError, refetch, isFetching } = usePlaces();
    const { tPlaces } = useImports();

    const [showDialog, setShowDialog] = useState(false);
    const [editingPlace, setEditingPlace] = useState<Place | null>(null);

    const handleCreate = () => {
        setEditingPlace(null);
        setShowDialog(true);
    };

    const handleEdit = (place: Place) => {
        setEditingPlace(place);
        setShowDialog(true);
    };

    return (
        <div className="space-y-6">
            <PageHeader title={tPlaces("page.title")}>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => refetch()}
                        disabled={isFetching}
                    >
                        <RefreshCw
                            className={`size-4 ${isFetching ? "animate-spin" : ""}`}
                        />
                    </Button>

                    <Button onClick={handleCreate}>
                        <Plus className="size-4" />
                        {tPlaces("actions.addPlace")}
                    </Button>
                </div>
            </PageHeader>


            <CloudinaryDialog />

            {isLoading ? (
                <div className="py-10 text-center text-muted-foreground">
                    {tPlaces("states.loading")}
                </div>
            ) : isError ? (
                <div className="py-10 text-center space-y-3">
                    <p className="text-destructive">
                        {tPlaces("states.error")}
                    </p>
                    <Button variant="outline" onClick={() => refetch()}>
                        {tPlaces("actions.retry")}
                    </Button>
                </div>
            ) : (
                <PlacesGrid
                    places={data}
                    onEdit={handleEdit}
                />
            )}

            <PlaceDialog
                open={showDialog}
                onOpenChange={setShowDialog}
                place={editingPlace}
                onSuccess={() => refetch()}
            />
        </div>
    );
}

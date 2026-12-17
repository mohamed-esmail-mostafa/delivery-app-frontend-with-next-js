"use client";
import React, { useState } from 'react'
import { useParams, useSearchParams } from "next/navigation";
import { Input } from '@/components/ui/input';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { Button } from '@/components/ui/button';

interface ImportedProduct {
    name: string;
    price: number | null;
    imageUrl: string | null;
    categoryId: number | null;
}

export default function page() {
    const { id } = useParams();
    const [image, setImage] = useState<File | null>(null);
    const [previewProducts, setPreviewProducts] = useState<ImportedProduct[]>([]);
    const [loading, setLoading] = useState(false);

    const { data: categories = [], isLoading, isError, isFetching, error } = useQuery({
        queryKey: ["store-categories", id],
        enabled: Boolean(id),
        queryFn: () =>
            api
                .get(`/stores/${id}/categories`)
                .then((res) => res.data?.data ?? []),
    })



    const extractMenu = async () => {
        if (!image) return;

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("image", image);

            const response = await fetch("/api/menu/extract", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                console.error("Gemini API Error:", result);
                throw new Error(result.error || result.message);
            }

            setPreviewProducts(result.data);

        } catch (error) {
            console.error(error);
            alert("Failed to extract menu");
        } finally {
            setLoading(false);
        }
    };


    console.log("store-categories", categories)
    return (
        <div className="space-y-6">

            <h1 className="text-2xl font-bold">
                Import Restaurant Menu
            </h1>

            <div className="space-y-3">
                <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setImage(e.target.files?.[0] ?? null)
                    }
                />

                <Button
                    onClick={extractMenu}
                    disabled={!image || loading}
                >
                    {loading ? "Extracting..." : "Extract with Gemini"}
                </Button>
            </div>

            <div className="space-y-3">
                {previewProducts.map((product, index) => (
                    <div key={index} className="flex gap-3 items-center">

                        <Input
                            value={product.name}
                            onChange={(e) => {
                                setPreviewProducts((prev) =>
                                    prev.map((item, i) =>
                                        i === index
                                            ? { ...item, name: e.target.value }
                                            : item
                                    )
                                );
                            }}
                        />

                        <Input
                            type="number"
                            value={product.price ?? ""}
                            onChange={(e) => {
                                const value = e.target.value;

                                setPreviewProducts((prev) =>
                                    prev.map((item, i) =>
                                        i === index
                                            ? {
                                                ...item,
                                                price: value === ""
                                                    ? null
                                                    : Number(value),
                                            }
                                            : item
                                    )
                                );
                            }}
                        />

                        <select
                            value={product.categoryId ?? ""}
                            onChange={(e) => {
                                const value = e.target.value;

                                setPreviewProducts((prev) =>
                                    prev.map((item, i) =>
                                        i === index
                                            ? {
                                                ...item,
                                                categoryId: value
                                                    ? Number(value)
                                                    : null,
                                            }
                                            : item
                                    )
                                );
                            }}
                            className="border rounded-md p-2"
                        >
                            <option value="">Select category</option>

                            {categories.map((category: any) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>

                    </div>
                ))}
            </div>

            <p>Products found: {previewProducts.length}</p>

        </div>
    )
}

import { Button } from '@/components/ui/button';
import PageHeader from '@/components/ui/page-header';
import useCategories from '@/hooks/categories/use-categories';
import useStoreTypes from '@/hooks/store-types/use-store-types';
import useImports from '@/hooks/use-imports';
import { Category } from '@/types/category';
import { Plus } from 'lucide-react';
import React, { useState, useMemo } from 'react'

export default function CategoriesPageContent() {


    const { data: categories = [], isLoading, error, refetch, isError, isFetching } = useCategories()
    const { tCategories, isArabic } = useImports()
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const { data: storeTypes = [], refetch: refetchStoreTypes } = useStoreTypes()

    const [search, setSearch] = useState("");
    const filteredCategories = useMemo(() => {
        return categories.filter((category: any) =>
            category.name
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [categories, search]);

    return (
        <div>
            <PageHeader title={tCategories("title")} subtitle={tCategories("subtitle")}>
                <Button
                    onClick={() => {
                        setSelectedCategory(null);
                        setDialogOpen(true);
                    }}
                >
                    <Plus className="h-4 w-4" />
                    {tCategories("add")}
                </Button>


            </PageHeader>
        </div>
    )
}

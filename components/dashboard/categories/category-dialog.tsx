
"use client";
import { useEffect, useState } from "react";
import { z } from "zod";
import * as Yup from 'yup'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import useImports from "@/hooks/use-imports";

import type {
    Category,
    CategoryFormValues,
} from "@/types/category";

import { Loader2 } from "lucide-react";
import { useFormik } from "formik";
import { StoreType } from "@/types/store-type";



interface CategoryDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    category?: Category | null;
    storeTypes: StoreType[];
    // onSubmit: (values: CategoryFormValues) => void;
    // isPending?: boolean;
}

export default function CategoryDialog({
    open,
    onOpenChange,
    category,
    storeTypes,
    // onSubmit,
    // isPending = false,
}: CategoryDialogProps) {
    const { tc, tCategories } = useImports();


    const formik = useFormik({
        initialValues: {
            name: "",
            description: "",
            storeTypeId: "",
            image: "",
            image_id: ""
        },
        validationSchema: Yup.object({}),
        onSubmit: async () => {

        }
    })



    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>
                        {category
                            ? tCategories("categories.edit")
                            : tCategories("categories.add")}
                    </DialogTitle>

                    <DialogDescription>
                        {category
                            ? tCategories("categories.editDescription")
                            : tCategories("categories.createDescription")}
                    </DialogDescription>
                </DialogHeader>

                <form className="space-y-5">
                    {/* Category Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            {tc("categories.name")}
                        </label>

                        <Input
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            placeholder={tc("categories.enterName")}
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            {tc("categories.description")}
                        </label>

                        <Textarea
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            placeholder={tc("categories.enterDescription")}
                            rows={3}
                        />
                    </div>

                    {/* Store Type */}
                 <div className="space-y-2">
            <label className="text-sm font-medium">
              {tc("categories.storeType")}
            </label>

            <Select
              value={formik.values.storeTypeId}
              onValueChange={(value) =>
                formik.setFieldValue("storeTypeId", value)
              }
            //   disabled={isPending}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={tc("categories.selectStoreType")}
                />
              </SelectTrigger>

              <SelectContent>
                {storeTypes.map((storeType) => (
                  <SelectItem
                    key={storeType.id}
                    value={storeType.id.toString()}
                  >
                    {storeType.name_ar}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {formik.touched.storeTypeId &&
              formik.errors.storeTypeId && (
                <p className="text-sm text-destructive">
                  {formik.errors.storeTypeId}
                </p>
              )}
          </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            // disabled={isPending}
                        >
                            {tc("categories.cancel")}
                        </Button>

                        <Button type="submit" 
                        // disabled={isPending}
                        >
                            {/* {isPending && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}

                            {category
                                ? tc("categories.update")
                                : tc("categories.create")} */}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

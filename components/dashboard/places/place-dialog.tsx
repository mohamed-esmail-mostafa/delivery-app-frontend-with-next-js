
"use client";

import React, { useEffect, useMemo } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "@/components/ui/toast";

import { api } from "@/lib/axios";
import useImports from "@/hooks/use-imports";
import useStoreTypes from "@/hooks/store-types/use-store-types";

// import { Place, PlaceFormValues } from "@/types/places";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { StoreType } from "@/types/store-type";
import { Place, PlaceFormValues  } from "@/types/places";

interface PlaceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  place?: Place | null;
  onSuccess: () => void;
}

export default function PlaceDialog({
  open,
  onOpenChange,
  place,
  onSuccess,
}: PlaceDialogProps) {
  const { tPlaces, isArabic } = useImports();
  const { data: storeTypes = [], isLoading: storeTypesLoading } =
    useStoreTypes();

  const isEditing = Boolean(place);


const initialValues = useMemo<PlaceFormValues>(
  () => ({
    name: place?.name ?? "",
    store_type_ids:
      place?.storeTypes?.map((item) => item.storeTypeId) ?? [],
  }),
  [place]
);

  const validationSchema = Yup.object({
    name: Yup.string()
      .trim()
      .required(tPlaces("validation.nameRequired")),
    store_type_ids: Yup.array()
      .of(Yup.number().required())
      .min(1, tPlaces("validation.storeTypesRequired")),
  });

  const formik = useFormik<PlaceFormValues>({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values, helpers) => {
      try {
        const payload = {
          name: values.name.trim(),
          store_type_ids: values.store_type_ids,
        };

        if (isEditing && place) {
          await api.put(`/places/update/${place.id}`, payload);
        } else {
          await api.post("/places/create", payload);
        }

        // toast.add(
        //   isEditing
        //     ? tPlaces("states.updateSuccess")
        //     : tPlaces("states.createSuccess")
        // );

        onSuccess();
        onOpenChange(false);
      } catch (error: any) {
        const message = error?.response?.data?.message;
        console.log("Error Message",message)
        toast.add(
          Array.isArray(message)
            ? message.join(", ")
            : message || tPlaces("states.saveError")
        );
      } finally {
        helpers.setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (open) {
      formik.resetForm({ values: initialValues });
    }
  }, [open, initialValues]);

  const toggleStoreType = (id: number, checked: boolean) => {
    const current = formik.values.store_type_ids;

    const next = checked
      ? [...current, id]
      : current.filter((item) => item !== id);

    formik.setFieldValue("store_type_ids", next);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? tPlaces("edit.title")
              : tPlaces("create.title")}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? tPlaces("edit.description")
              : tPlaces("create.description")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Place name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              {tPlaces("form.name")}
            </Label>

            <Input
              id="name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder={tPlaces("form.namePlaceholder")}
              disabled={formik.isSubmitting}
              aria-invalid={Boolean(
                formik.touched.name && formik.errors.name
              )}
            />

            {formik.touched.name && formik.errors.name && (
              <p className="text-xs text-destructive">
                {formik.errors.name}
              </p>
            )}
          </div>

          {/* Store types */}
          <div className="space-y-3">
            <div>
              <Label>{tPlaces("form.storeTypes")}</Label>
              <p className="text-sm text-muted-foreground">
                {tPlaces("form.storeTypesDescription")}
              </p>
            </div>

            {storeTypesLoading ? (
              <p className="text-sm text-muted-foreground">
                {tPlaces("states.loadingStoreTypes")}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg border p-3 max-h-64 overflow-y-auto">
                {storeTypes.map((storeType: any) => {
                  const checked =
                    formik.values.store_type_ids.includes(storeType.id);

                  return (
                    <label
                      key={storeType.id}
                      className="flex items-center gap-3 rounded-md p-2 hover:bg-muted cursor-pointer"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) =>
                          toggleStoreType(storeType.id, value === true)
                        }
                        disabled={formik.isSubmitting}
                      />

                      <span className="text-sm">
                        {isArabic
                          ? storeType.name_ar
                          : storeType.name_en}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}

            {formik.touched.store_type_ids &&
              formik.errors.store_type_ids && (
                <p className="text-xs text-destructive">
                  {formik.errors.store_type_ids as string}
                </p>
              )}

            <p className="text-xs text-muted-foreground">
              {tPlaces("form.selectedTypes", {
                count: formik.values.store_type_ids.length,
              })}
            </p>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={formik.isSubmitting}
            >
              {tPlaces("actions.cancel")}
            </Button>

            <Button
              type="submit"
              disabled={formik.isSubmitting || storeTypesLoading}
            >
              {formik.isSubmitting
                ? tPlaces("actions.saving")
                : isEditing
                  ? tPlaces("actions.update")
                  : tPlaces("actions.create")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

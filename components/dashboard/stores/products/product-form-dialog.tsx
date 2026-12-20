'use client';

import React, { useEffect, useMemo } from 'react';
import { FormikErrors, FormikTouched, useFormik } from 'formik';
import * as Yup from 'yup';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/ui/input-error';
import { CloudinaryImageUpload } from '@/components/ui/cloudinary-image-upload';
import { toast } from '@/components/ui/toast';
import useImports from '@/hooks/use-imports';
import useCreateProduct from '@/hooks/products/use-create-product';
import useUpdateProduct from '@/hooks/products/use-update-product';
import { Category } from '@/types/category';
import { Product, ProductAttributeDto, StoreAttribute } from '@/types/product';
import { api } from '@/lib/axios';
import axios from 'axios';

interface AttributeValueForm {
  value: string;
  price: string;
}

interface AttributeGroupForm {
  attributeId: string;
  values: AttributeValueForm[];
}

interface ProductFormValues {
  name: string;
  description: string;
  storeCategoryId: string;
  price: string;
  image: string;
  attributes: AttributeGroupForm[];
}

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  storeId: number;
  categories: Category[];
  attributes: StoreAttribute[];
  productEditing?: Product | null;
}

const emptyValues: ProductFormValues = {
  name: '',
  description: '',
  storeCategoryId: '',
  price: '',
  image: '',
  attributes: [],
};

export default function ProductFormDialog({
  open,
  onOpenChange,
  storeId,
  categories,
  attributes,
  productEditing,
}: ProductFormDialogProps) {
  const { tStores, tc } = useImports();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct(storeId);

  const isEditing = Boolean(productEditing);
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const validationSchema = useMemo(
    () =>
      Yup.object({
        name: Yup.string()
          .trim()
          .min(2, tStores('products.validation.nameMin'))
          .required(tStores('products.validation.nameRequired')),
        storeCategoryId: Yup.string().required(tStores('products.validation.categoryRequired')),
        price: Yup.string().test(
          'valid-price',
          tStores('products.validation.priceInvalid'),
          (val) => {
            if (!val) return true;
            const num = Number(val);
            return !Number.isNaN(num) && num >= 0;
          }
        ),
        attributes: Yup.array().of(
          Yup.object({
            attributeId: Yup.string().required(tStores('products.validation.attributeRequired')),
            values: Yup.array().of(
              Yup.object({
                value: Yup.string().trim().required(tStores('products.validation.valueRequired')),
                price: Yup.string().test(
                  'valid-value-price',
                  tStores('products.validation.priceInvalid'),
                  (val) => {
                    if (!val) return true;
                    const num = Number(val);
                    return !Number.isNaN(num) && num >= 0;
                  }
                ),
              })
            ),
          })
        ),
      }),
    [tStores]
  );

  const formik = useFormik<ProductFormValues>({
    initialValues: emptyValues,
    validationSchema,
    onSubmit: async (values) => {
      const formattedAttributes: ProductAttributeDto[] = values.attributes.map((attr) => ({
        attributeId: Number(attr.attributeId),
        values: attr.values.map((v) => ({
          value: v.value.trim(),
          price: v.price ? Number(v.price) : 0,
        })),
      }));

      const payload = {
        storeId,
        storeCategoryId: Number(values.storeCategoryId),
        name: values.name.trim(),
        description: values.description.trim() || undefined,
        price: values.price ? Number(values.price) : undefined,
        image: values.image || undefined,
        attributes: formattedAttributes,
      };

      try {
        if (productEditing) {
          await updateMutation.mutateAsync({
            id: productEditing.id,
            ...payload,
          });
          toast.add({
            title: tStores('products.dialog.successUpdate'),
            type: 'success',
          });
        } else {
          console.log("playload from prodcut-form-dialog.tsx" ,payload)
          // await createMutation.mutateAsync(payload);
          // await api.post("/products" , payload)
          await axios.post(`http://localhost:3000/products`, payload);
          toast.add({
            title: tStores('products.dialog.successCreate'),
            type: 'success',
          });
        }
        onOpenChange(false);
      } catch (error){
        console.log("Error" ,error)
        toast.add({
          title: isEditing
            ? tStores('products.dialog.errorUpdate')
            : tStores('products.dialog.errorCreate'),
          type: 'error',
        });
      }
    },
  });

  useEffect(() => {
    if (!open) return;

    if (productEditing) {
      formik.setValues({
        name: productEditing.name ?? '',
        description: productEditing.description ?? '',
        storeCategoryId: String(productEditing.storeCategoryId ?? ''),
        price:
          productEditing.price !== null && productEditing.price !== undefined
            ? String(productEditing.price)
            : '',
        image: productEditing.image ?? '',
        attributes: (productEditing.attributes ?? []).map((attr) => ({
          attributeId: String(attr.id),
          values: (attr.values ?? []).map((v) => ({
            value: v.value ?? '',
            price: v.price !== null && v.price !== undefined ? String(v.price) : '',
          })),
        })),
      });
    } else {
      formik.resetForm({ values: emptyValues });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, productEditing]);

  const handleAddAttributeGroup = () => {
    formik.setFieldValue('attributes', [
      ...formik.values.attributes,
      { attributeId: '', values: [{ value: '', price: '' }] },
    ]);
  };

  const handleRemoveAttributeGroup = (index: number) => {
    formik.setFieldValue(
      'attributes',
      formik.values.attributes.filter((_, i) => i !== index)
    );
  };

  const handleAddAttributeValue = (groupIndex: number) => {
    const group = formik.values.attributes[groupIndex];
    formik.setFieldValue(`attributes.${groupIndex}.values`, [
      ...group.values,
      { value: '', price: '' },
    ]);
  };

  const handleRemoveAttributeValue = (groupIndex: number, valueIndex: number) => {
    const group = formik.values.attributes[groupIndex];
    formik.setFieldValue(
      `attributes.${groupIndex}.values`,
      group.values.filter((_, i) => i !== valueIndex)
    );
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !isSubmitting && onOpenChange(next)}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? tStores('products.dialog.editTitle')
              : tStores('products.dialog.createTitle')}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? tStores('products.dialog.editDescription')
              : tStores('products.dialog.createDescription')}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <CloudinaryImageUpload
                id="store-product-image"
                label={tStores('products.dialog.image')}
                variant="square"
                folder="products"
                value={formik.values.image}
                // onChange={(url) => formik.setFieldValue('image', url)}
                onChange={(image) => formik.setFieldValue('image', image?.url ?? '')}
              />
            </div>

            <div className="space-y-4 sm:col-span-8">
              <div className="space-y-1.5">
                <Label htmlFor="product-name">{tStores('products.dialog.name')} *</Label>
                <Input
                  id="product-name"
                  name="name"
                  placeholder={tStores('products.dialog.namePlaceholder')}
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.name && formik.errors.name && (
                  <InputError message={formik.errors.name} />
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>{tStores('products.dialog.category')} *</Label>
                  <Select
                    value={formik.values.storeCategoryId}
                    onValueChange={(val) => formik.setFieldValue('storeCategoryId', val ?? '')}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={tStores('products.dialog.categoryPlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={String(cat.id)}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formik.touched.storeCategoryId && formik.errors.storeCategoryId && (
                    <InputError message={formik.errors.storeCategoryId} />
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="product-price">{tStores('products.dialog.price')}</Label>
                  <Input
                    id="product-price"
                    name="price"
                    type="number"
                    min="0"
                    step="any"
                    dir="ltr"
                    placeholder={tStores('products.dialog.pricePlaceholder')}
                    value={formik.values.price}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.price && formik.errors.price && (
                    <InputError message={formik.errors.price} />
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="product-description">
                  {tStores('products.dialog.description')}
                </Label>
                <Textarea
                  id="product-description"
                  name="description"
                  rows={2}
                  placeholder={tStores('products.dialog.descriptionPlaceholder')}
                  value={formik.values.description}
                  onChange={formik.handleChange}
                />
              </div>
            </div>
          </div>

          {/* Attributes & Options */}
          <div className="bg-muted/30 space-y-3 rounded-xl border p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold">
                  {tStores('products.dialog.attributesTitle')}
                </h4>
                <p className="text-muted-foreground text-xs">
                  {tStores('products.dialog.attributesHint')}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddAttributeGroup}
              >
                <Plus className="me-1.5 size-3.5" />
                {tStores('products.dialog.addAttribute')}
              </Button>
            </div>

            {formik.values.attributes.map((group, gIdx) => {
              const groupErrors = Array.isArray(formik.errors.attributes)
                ? (formik.errors.attributes[gIdx] as FormikErrors<AttributeGroupForm> | undefined)
                : undefined;
              const groupTouched = Array.isArray(formik.touched.attributes)
                ? (formik.touched.attributes[gIdx] as FormikTouched<AttributeGroupForm> | undefined)
                : undefined;

              return (
                <div key={gIdx} className="bg-background space-y-3 rounded-lg border p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-full max-w-xs space-y-1">
                      <Select
                        value={group.attributeId}
                        onValueChange={(val) =>
                          formik.setFieldValue(`attributes.${gIdx}.attributeId`, val ?? '')
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder={tStores('products.dialog.selectAttribute')} />
                        </SelectTrigger>
                        <SelectContent>
                          {attributes.map((attr) => (
                            <SelectItem key={attr.id} value={String(attr.id)}>
                              {attr.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {groupTouched?.attributeId && groupErrors?.attributeId && (
                        <InputError message={groupErrors.attributeId} />
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleAddAttributeValue(gIdx)}
                      >
                        <Plus className="me-1 size-3.5" />
                        {tStores('products.dialog.addValue')}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveAttributeGroup(gIdx)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {group.values.map((valItem, vIdx) => {
                      const valError = Array.isArray(groupErrors?.values)
                        ? (groupErrors.values[vIdx] as FormikErrors<AttributeValueForm> | undefined)
                        : undefined;
                      const valTouched = Array.isArray(groupTouched?.values)
                        ? (groupTouched.values[vIdx] as FormikTouched<AttributeValueForm> | undefined)
                        : undefined;

                      return (
                        <div key={vIdx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                          <div className="sm:col-span-6">
                            <Input
                              placeholder={tStores('products.dialog.valuePlaceholder')}
                              value={valItem.value}
                              onChange={(e) =>
                                formik.setFieldValue(
                                  `attributes.${gIdx}.values.${vIdx}.value`,
                                  e.target.value
                                )
                              }
                            />
                            {valTouched?.value && valError?.value && (
                              <InputError message={valError.value} />
                            )}
                          </div>
                          <div className="sm:col-span-4">
                            <Input
                              type="number"
                              min="0"
                              step="any"
                              dir="ltr"
                              placeholder={tStores('products.dialog.valuePricePlaceholder')}
                              value={valItem.price}
                              onChange={(e) =>
                                formik.setFieldValue(
                                  `attributes.${gIdx}.values.${vIdx}.price`,
                                  e.target.value
                                )
                              }
                            />
                            {valTouched?.price && valError?.price && (
                              <InputError message={valError.price} />
                            )}
                          </div>
                          <div className="sm:col-span-2">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              disabled={group.values.length <= 1}
                              onClick={() => handleRemoveAttributeValue(gIdx, vIdx)}
                              className="text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => onOpenChange(false)}
            >
              {tc('cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="me-2 size-4 animate-spin" />}
              {isEditing
                ? tStores('products.dialog.updateButton')
                : tStores('products.dialog.createButton')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

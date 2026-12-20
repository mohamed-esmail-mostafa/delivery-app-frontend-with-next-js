'use client';

import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import { FormikErrors, FormikTouched, useFormik } from 'formik';
import * as Yup from 'yup';
import { Loader2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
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
import useStoreCategories from '@/hooks/stores/use-store-categories';
import useAttributes from '@/hooks/attributes/use-attributes';
import useCreateProduct from '@/hooks/products/use-create-product';
import useUpdateProduct from '@/hooks/products/use-update-product';
import { Product, ProductAttributeDto, StoreAttribute } from '@/types/product';
import ProductAttributesSection, { AttributeGroupForm } from './product-attributes-section';

interface ProductFormValues {
  name: string;
  description: string;
  storeCategoryId: string;
  price: string;
  on_sale: boolean;
  sale_price: string;
  isActive: boolean;
  isFeatured: boolean;
  isAvailable: boolean;
  image: string;
  image_id: string;
  attributes: AttributeGroupForm[];
}

interface ProductFormProps {
  storeId: number;
  productEditing?: Product | null;
}

const emptyValues: ProductFormValues = {
  name: '',
  description: '',
  storeCategoryId: '',
  price: '',
  on_sale: false,
  sale_price: '',
  isActive: true,
  isFeatured: false,
  isAvailable: true,
  image: '',
  image_id: '',
  attributes: [],
};

export default function ProductForm({ storeId, productEditing }: ProductFormProps) {
  const router = useRouter();
  const { tStores, tc } = useImports();
  const { data: categories = [] } = useStoreCategories(storeId);
  const { data: attributesRaw } = useAttributes();
console.log("categories" ,categories)
  const attributes: StoreAttribute[] = useMemo(() => {
    if (Array.isArray(attributesRaw)) return attributesRaw;
    if (attributesRaw && Array.isArray(attributesRaw.data)) return attributesRaw.data;
    return [];
  }, [attributesRaw]);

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
        sale_price: Yup.string().when('on_sale', {
          is: true,
          then: (schema) =>
            schema.test('valid-sale-price', tStores('products.validation.priceInvalid'), (val) => {
              if (!val) return false;
              const num = Number(val);
              return !Number.isNaN(num) && num >= 0;
            }),
          otherwise: (schema) => schema.notRequired(),
        }),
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
        price: values.price !== '' ? Number(values.price) : undefined,
        on_sale: values.on_sale,
        sale_price: values.on_sale && values.sale_price !== '' ? Number(values.sale_price) : undefined,
        product_type: formattedAttributes.length > 0 ? 'variable' : 'simple',
        isActive: values.isActive,
        isFeatured: values.isFeatured,
        isAvailable: values.isAvailable,
        image: values.image || undefined,
        image_id: values.image_id || undefined,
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
          await createMutation.mutateAsync(payload);
          console.log("Payload" ,payload)
          toast.add({
            title: tStores('products.dialog.successCreate'),
            type: 'success',
          });
        }
        router.push(`/dashboard/stores/products/${storeId}`);
      } catch (error) {
        console.log("payload" , payload)
        const axiosError = error as AxiosError<{ message?: string | string[] }>;
        const serverMessage = axiosError?.response?.data?.message;
        const formattedMessage = Array.isArray(serverMessage)
          ? serverMessage.join(', ')
          : serverMessage;

        toast.add({
          title:
            formattedMessage ||
            (isEditing
              ? tStores('products.dialog.errorUpdate')
              : tStores('products.dialog.errorCreate')),
          type: 'error',
        });
      }
    },
  });

  useEffect(() => {
    if (!productEditing) return;

    formik.setValues({
      name: productEditing.name ?? '',
      description: productEditing.description ?? '',
      storeCategoryId: String(productEditing.storeCategoryId ?? ''),
      price:
        productEditing.price !== null && productEditing.price !== undefined
          ? String(productEditing.price)
          : '',
      on_sale: Boolean(productEditing.on_sale),
      sale_price:
        productEditing.sale_price !== null && productEditing.sale_price !== undefined
          ? String(productEditing.sale_price)
          : '',
      isActive: productEditing.isActive ?? true,
      isFeatured: productEditing.isFeatured ?? false,
      isAvailable: productEditing.isAvailable ?? true,
      image: productEditing.image ?? '',
      image_id: productEditing.image_id ?? '',
      attributes: (productEditing.attributes ?? []).map((attr) => ({
        attributeId: String(attr.id),
        values: (attr.values ?? []).map((v) => ({
          value: v.value ?? '',
          price: v.price !== null && v.price !== undefined ? String(v.price) : '',
        })),
      })),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productEditing]);

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Image Upload */}
            <div className="lg:col-span-4">
              <CloudinaryImageUpload
                id="store-product-image"
                label={tStores('products.dialog.image')}
                variant="square"
                folder="products"
                value={formik.values.image}
                publicId={formik.values.image_id}
                onChange={(uploaded) => {
                  formik.setFieldValue('image', uploaded?.url ?? '');
                  formik.setFieldValue('image_id', uploaded?.publicId ?? '');
                }}
              />
            </div>

            {/* Core Fields */}
            <div className="space-y-4 lg:col-span-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                      {categories.map((cat) => {
                        const valueId = (cat as { storeCategoryId?: number }).storeCategoryId ?? cat.id;
                        return (
                          <SelectItem key={valueId} value={String(valueId)}>
                            {cat.name}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                  {formik.touched.storeCategoryId && formik.errors.storeCategoryId && (
                    <InputError message={formik.errors.storeCategoryId} />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

                {formik.values.on_sale && (
                  <div className="space-y-1.5">
                    <Label htmlFor="product-sale-price">
                      {tStores('products.form.salePrice')} *
                    </Label>
                    <Input
                      id="product-sale-price"
                      name="sale_price"
                      type="number"
                      min="0"
                      step="any"
                      dir="ltr"
                      placeholder={tStores('products.dialog.pricePlaceholder')}
                      value={formik.values.sale_price}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.sale_price && formik.errors.sale_price && (
                      <InputError message={formik.errors.sale_price} />
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="product-description">
                  {tStores('products.dialog.description')}
                </Label>
                <Textarea
                  id="product-description"
                  name="description"
                  rows={3}
                  placeholder={tStores('products.dialog.descriptionPlaceholder')}
                  value={formik.values.description}
                  onChange={formik.handleChange}
                />
              </div>

              {/* Status & Sale Toggles */}
              <div className="bg-muted/30 grid grid-cols-2 gap-4 rounded-xl border p-4 sm:grid-cols-4">
                <label className="flex cursor-pointer items-center justify-between gap-2 text-sm">
                  <span>{tStores('products.form.onSale')}</span>
                  <Switch
                    checked={formik.values.on_sale}
                    onCheckedChange={(checked) => formik.setFieldValue('on_sale', checked)}
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between gap-2 text-sm">
                  <span>{tStores('products.card.active')}</span>
                  <Switch
                    checked={formik.values.isActive}
                    onCheckedChange={(checked) => formik.setFieldValue('isActive', checked)}
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between gap-2 text-sm">
                  <span>{tStores('products.card.available')}</span>
                  <Switch
                    checked={formik.values.isAvailable}
                    onCheckedChange={(checked) => formik.setFieldValue('isAvailable', checked)}
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between gap-2 text-sm">
                  <span>{tStores('products.card.featured')}</span>
                  <Switch
                    checked={formik.values.isFeatured}
                    onCheckedChange={(checked) => formik.setFieldValue('isFeatured', checked)}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Attributes & Options */}
          <ProductAttributesSection
            attributeGroups={formik.values.attributes}
            attributes={attributes}
            errors={
              formik.errors.attributes as FormikErrors<AttributeGroupForm>[] | string | undefined
            }
            touched={formik.touched.attributes as FormikTouched<AttributeGroupForm>[] | undefined}
            setFieldValue={formik.setFieldValue}
          />

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => router.push(`/dashboard/stores/products/${storeId}`)}
            >
              {tc('cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="me-2 size-4 animate-spin" />
              ) : (
                <Save className="me-2 size-4" />
              )}
              {isEditing
                ? tStores('products.dialog.updateButton')
                : tStores('products.dialog.createButton')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

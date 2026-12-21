'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import { FormikErrors, FormikTouched, useFormik } from 'formik';
import * as Yup from 'yup';
import { ArrowLeft, CheckCheck, Loader2, Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import PageHeader from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/components/ui/toast';
import useImports from '@/hooks/use-imports';
import useStoreCategories from '@/hooks/stores/use-store-categories';
import useAttributes from '@/hooks/attributes/use-attributes';
import useBulkCreateProducts from '@/hooks/products/use-bulk-create-products';
import {
  CreateProductPayload,
  ImportedProductFormItem,
  StoreAttribute,
} from '@/types/product';
import MenuImportTabs from './menu-import-tabs';
import ProductReviewCard from './product-review-card';

interface AiMenuFormValues {
  products: ImportedProductFormItem[];
}

export default function AiMenuPageContent() {
  const { id } = useParams<{ id: string }>();
  const storeId = Number(id);
  const router = useRouter();
  const { tStores } = useImports();
  const [bulkCategoryId, setBulkCategoryId] = useState('');
  const [bulkAttributeId, setBulkAttributeId] = useState('');

  const bulkCreateMutation = useBulkCreateProducts();
  const { data: categories = [] } = useStoreCategories(storeId);
  const { data: attributesRaw } = useAttributes();

  const attributes: StoreAttribute[] = useMemo(() => {
    if (Array.isArray(attributesRaw)) return attributesRaw;
    if (attributesRaw && Array.isArray(attributesRaw.data)) return attributesRaw.data;
    return [];
  }, [attributesRaw]);

  const validationSchema = useMemo(
    () =>
      Yup.object({
        products: Yup.array()
          .of(
            Yup.object({
              name: Yup.string()
                .trim()
                .min(2, tStores('aiMenu.validation.nameTooShort'))
                .required(tStores('aiMenu.validation.nameRequired')),
              storeCategoryId: Yup.string().required(tStores('aiMenu.validation.categoryRequired')),
              hasVariants: Yup.boolean().required(),
              price: Yup.string().when('hasVariants', {
                is: false,
                then: (schema) =>
                  schema
                    .required(tStores('aiMenu.validation.priceRequired'))
                    .test('valid-price', tStores('aiMenu.validation.priceInvalid'), (val) => {
                      if (!val) return false;
                      const num = Number(val);
                      return !Number.isNaN(num) && num >= 0;
                    }),
                otherwise: (schema) => schema.notRequired(),
              }),
              attributeId: Yup.string().when('hasVariants', {
                is: true,
                then: (schema) => schema.required(tStores('aiMenu.validation.attributeRequired')),
                otherwise: (schema) => schema.notRequired(),
              }),
              variants: Yup.array().when('hasVariants', {
                is: true,
                then: (schema) =>
                  schema
                    .min(1, tStores('aiMenu.validation.optionsMin'))
                    .of(
                      Yup.object({
                        value: Yup.string()
                          .trim()
                          .required(tStores('aiMenu.validation.optionRequired')),
                        price: Yup.string()
                          .required(tStores('aiMenu.validation.priceRequired'))
                          .test(
                            'valid-variant-price',
                            tStores('aiMenu.validation.priceInvalid'),
                            (val) => {
                              if (!val) return false;
                              const num = Number(val);
                              return !Number.isNaN(num) && num >= 0;
                            }
                          ),
                      })
                    ),
                otherwise: (schema) => schema.notRequired(),
              }),
            })
          )
          .min(1, tStores('aiMenu.validation.productsMin')),
      }),
    [tStores]
  );

  const formik = useFormik<AiMenuFormValues>({
    initialValues: {
      products: [],
    },
    validationSchema,
    onSubmit: async (values) => {
      console.log("values" ,values , "storeId" , storeId)
      if (!storeId) return;

      const productsPayload: CreateProductPayload[] = values.products.map((item) => {
        const isVariableProduct = item.hasVariants && item.variants.length > 1;
        const base: CreateProductPayload = {
          storeId,
          storeCategoryId: Number(item.storeCategoryId),
          name: item.name.trim(),
          ...(item.image ? { image: item.image } : {}),
          ...(item.image_id ? { image_id: item.image_id } : {}),
          product_type: isVariableProduct ? 'variable' : 'simple',
        };

        if (isVariableProduct) {
          return {
            ...base,
            attributes: [
              {
                attributeId: Number(item.attributeId),
                values: item.variants.map((v) => ({
                  value: v.value.trim(),
                  price: Number(v.price),
                })),
              },
            ],
          };
        }

        const singlePrice = item.hasVariants
          ? Number(item.variants[0]?.price ?? 0)
          : Number(item.price);

        return {
          ...base,
          price: singlePrice,
        };
      });

      try {
        console.log("productsPayload" ,productsPayload)
        await bulkCreateMutation.mutateAsync({
          storeId,
          products: productsPayload,
        });

        toast.add({
          title: tStores('aiMenu.review.saveSuccess', { count: productsPayload.length }),
          type: 'success',
        });
        console.log("succe")
        router.push(`/dashboard/stores/products/${storeId}`);
      } catch (error) {
        console.log("Error in Bulk products" , error)
        const axiosError = error as AxiosError<{ message?: string | string[] }>;
        const serverMessage = axiosError?.response?.data?.message;
        const formattedMessage = Array.isArray(serverMessage)
          ? serverMessage.join(', ')
          : serverMessage;

        toast.add({
          title: formattedMessage || tStores('aiMenu.review.saveError'),
          type: 'error',
        });
      }
    },
  });

  const handleImportProducts = (imported: ImportedProductFormItem[]) => {
    const withDefaults = imported.map((item) => ({
      ...item,
      storeCategoryId: item.storeCategoryId || bulkCategoryId,
      attributeId: item.hasVariants ? item.attributeId || bulkAttributeId : item.attributeId,
    }));

    formik.setFieldValue('products', [...formik.values.products, ...withDefaults]);
  };

  const handleAddEmptyProduct = () => {
    const newProduct: ImportedProductFormItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: '',
      storeCategoryId: bulkCategoryId,
      image: '',
      image_id: '',
      hasVariants: false,
      price: '',
      attributeId: bulkAttributeId,
      variants: [{ value: '', price: '' }],
    };

    formik.setFieldValue('products', [...formik.values.products, newProduct]);
  };

  const handleRemoveProduct = (index: number) => {
    const next = formik.values.products.filter((_, i) => i !== index);
    formik.setFieldValue('products', next);
  };

  const handleApplyCategoryToAll = () => {
    if (!bulkCategoryId) return;
    const updated = formik.values.products.map((p) => ({
      ...p,
      storeCategoryId: bulkCategoryId,
    }));
    formik.setFieldValue('products', updated);
    toast.add({ title: tStores('aiMenu.review.appliedCategory'), type: 'success' });
  };

  const handleApplyAttributeToAll = () => {
    if (!bulkAttributeId) return;
    const updated = formik.values.products.map((p) =>
      p.hasVariants ? { ...p, attributeId: bulkAttributeId } : p
    );
    formik.setFieldValue('products', updated);
    toast.add({ title: tStores('aiMenu.review.appliedAttribute'), type: 'success' });
  };

  const products = formik.values.products;

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<Sparkles />}
        title={tStores('aiMenu.title')}
        subtitle={tStores('aiMenu.subtitle')}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/dashboard/stores/products/${storeId}`}>
            <Button type="button" variant="outline">
              <ArrowLeft className="me-2 size-4" />
              {tStores('products.form.backToProducts')}
            </Button>
          </Link>
          <Button type="button" variant="outline" onClick={handleAddEmptyProduct}>
            <Plus className="me-2 size-4" />
            {tStores('aiMenu.addManualProduct')}
          </Button>
        </div>
      </PageHeader>

      <MenuImportTabs onImportProducts={handleImportProducts} />

      {products.length > 0 && (
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Review Header & Bulk Controls */}
          <div className="bg-card flex flex-col gap-4 rounded-xl border p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold">{tStores('aiMenu.review.title')}</h2>
              <Badge variant="secondary">
                {tStores('aiMenu.review.count', { count: products.length })}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Bulk Category */}
              <div className="flex items-center gap-1.5">
                <Select
                  value={bulkCategoryId}
                  onValueChange={(value) => setBulkCategoryId(value ?? '')}
                >
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder={tStores('aiMenu.review.bulkCategory')} />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => {
                      const valueId =
                        (cat as { storeCategoryId?: number }).storeCategoryId ?? cat.id;
                      return (
                        <SelectItem key={valueId} value={String(valueId)}>
                          {cat.name}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!bulkCategoryId}
                  onClick={handleApplyCategoryToAll}
                >
                  <CheckCheck className="me-1 size-3.5" />
                  {tStores('aiMenu.review.applyAll')}
                </Button>
              </div>

              {/* Bulk Attribute */}
              <div className="flex items-center gap-1.5">
                <Select
                  value={bulkAttributeId}
                  onValueChange={(value) => setBulkAttributeId(value ?? '')}
                >
                  <SelectTrigger className="w-44">
                    <SelectValue placeholder={tStores('aiMenu.review.bulkAttribute')} />
                  </SelectTrigger>
                  <SelectContent>
                    {attributes.map((attr) => (
                      <SelectItem key={attr.id} value={String(attr.id)}>
                        {attr.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!bulkAttributeId}
                  onClick={handleApplyAttributeToAll}
                >
                  <CheckCheck className="me-1 size-3.5" />
                  {tStores('aiMenu.review.applyAll')}
                </Button>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-destructive hover:bg-destructive/10"
                onClick={() => formik.setFieldValue('products', [])}
              >
                <Trash2 className="me-1 size-3.5" />
                {tStores('aiMenu.review.clearAll')}
              </Button>
            </div>
          </div>

          {/* Product Review Cards */}
          <div className="space-y-4">
            {products.map((product, index) => {
              const itemErrors = Array.isArray(formik.errors.products)
                ? (formik.errors.products[index] as FormikErrors<ImportedProductFormItem> | undefined)
                : undefined;
              const itemTouched = Array.isArray(formik.touched.products)
                ? (formik.touched.products[index] as FormikTouched<ImportedProductFormItem> | undefined)
                : undefined;

              return (
                <ProductReviewCard
                  key={product.id}
                  index={index}
                  product={product}
                  categories={categories}
                  attributes={attributes}
                  errors={itemErrors}
                  touched={itemTouched}
                  setFieldValue={formik.setFieldValue}
                  onRemove={handleRemoveProduct}
                />
              );
            })}
          </div>

          {/* Sticky Footer Submit */}
          <div className="bg-background/95 sticky bottom-4 z-10 flex flex-col gap-3 rounded-xl border p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <span className="text-muted-foreground text-sm">
              {tStores('aiMenu.review.readyText', { count: products.length, id })}
            </span>

            <Button type="submit" onClick={()=>formik.handleSubmit()} 
            // disabled={bulkCreateMutation.isPending}
            
            >
              {bulkCreateMutation.isPending ? (
                <>
                  <Loader2 className="me-2 size-4 animate-spin" />
                  {tStores('aiMenu.review.saving')}
                </>
              ) : (
                <>
                  <Save className="me-2 size-4" />
                  {tStores('aiMenu.review.saveAll', { count: products.length })}
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

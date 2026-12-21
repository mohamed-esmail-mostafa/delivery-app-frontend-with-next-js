'use client';

import React, { useState } from 'react';
import { FormikErrors, FormikTouched } from 'formik';
import { DollarSign, Layers, Loader2, Plus, Sparkles, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { Category } from '@/types/category';
import { ImportedProductFormItem, StoreAttribute } from '@/types/product';

interface ProductReviewCardProps {
  index: number;
  product: ImportedProductFormItem;
  categories: Category[];
  attributes: StoreAttribute[];
  errors?: FormikErrors<ImportedProductFormItem>;
  touched?: FormikTouched<ImportedProductFormItem>;
  setFieldValue: (field: string, value: unknown, shouldValidate?: boolean) => void;
  onRemove: (index: number) => void;
}

export default function ProductReviewCard({
  index,
  product,
  categories,
  attributes,
  errors,
  touched,
  setFieldValue,
  onRemove,
}: ProductReviewCardProps) {
  const { tStores } = useImports();
  const [suggesting, setSuggesting] = useState(false);
  const basePath = `products.${index}`;

  const handleTogglePricingMode = (hasVariants: boolean) => {
    setFieldValue(`${basePath}.hasVariants`, hasVariants);
    if (hasVariants) {
      const filled = product.variants.filter((v) => v.value.trim() || v.price.trim());
      if (filled.length < 2) {
        setFieldValue(`${basePath}.variants`, [
          { value: filled[0]?.value ?? '', price: filled[0]?.price || product.price || '' },
          { value: '', price: '' },
        ]);
      }
    } else {
      if (!product.price && product.variants[0]?.price) {
        setFieldValue(`${basePath}.price`, product.variants[0].price);
      }
      setFieldValue(`${basePath}.attributeId`, '');
    }
  };

  const handleAddVariant = () => {
    setFieldValue(`${basePath}.variants`, [
      ...product.variants,
      { value: '', price: '' },
    ]);
  };

  const handleRemoveVariant = (variantIndex: number) => {
    const next = product.variants.filter((_, i) => i !== variantIndex);
    if (next.length <= 1) {
      setFieldValue(`${basePath}.hasVariants`, false);
      setFieldValue(`${basePath}.price`, next[0]?.price ?? '');
      setFieldValue(`${basePath}.attributeId`, '');
      setFieldValue(`${basePath}.variants`, [{ value: '', price: '' }]);
      return;
    }
    setFieldValue(`${basePath}.variants`, next);
  };

  const handleSuggestImage = async () => {
    const query = product.name.trim();
    if (!query) return;

    try {
      setSuggesting(true);
      const res = await fetch(`/api/menu/suggest-image?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (res.ok && data?.imageUrl) {
        setFieldValue(`${basePath}.image`, data.imageUrl);
        setFieldValue(`${basePath}.image_id`, '');
        toast.add({ title: tStores('aiMenu.review.imageSuggested'), type: 'success' });
      } else {
        toast.add({ title: tStores('aiMenu.review.noImageFound'), type: 'error' });
      }
    } catch {
      toast.add({ title: tStores('aiMenu.review.noImageFound'), type: 'error' });
    } finally {
      setSuggesting(false);
    }
  };

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardContent className="p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-2 border-b pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">#{index + 1}</Badge>
            <span className="line-clamp-1 text-sm font-semibold">
              {product.name.trim() || tStores('aiMenu.review.untitled')}
            </span>
            {product.hasVariants && (
              <Badge variant="secondary" className="text-[11px]">
                {tStores('aiMenu.review.multiPriceBadge', { count: product.variants.length })}
              </Badge>
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onRemove(index)}
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="me-1.5 size-4" />
            {tStores('aiMenu.review.remove')}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Product Image + URL Override + Suggest */}
          <div className="space-y-2.5 lg:col-span-3">
            <CloudinaryImageUpload
              id={`product-image-${product.id}`}
              label={tStores('aiMenu.review.productImage')}
              variant="square"
              folder="products"
              value={product.image}
              publicId={product.image_id}
              onChange={(uploaded) => {
                setFieldValue(`${basePath}.image`, uploaded?.url ?? '');
                setFieldValue(`${basePath}.image_id`, uploaded?.publicId ?? '');
              }}
            />

            <div className="space-y-1.5">
              <Input
                dir="ltr"
                value={product.image}
                placeholder={tStores('aiMenu.review.imageUrlPlaceholder')}
                onChange={(e) => {
                  setFieldValue(`${basePath}.image`, e.target.value);
                  setFieldValue(`${basePath}.image_id`, '');
                }}
                className="h-8 text-xs"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 w-full text-xs"
                disabled={!product.name.trim() || suggesting}
                onClick={handleSuggestImage}
              >
                {suggesting ? (
                  <Loader2 className="me-1.5 size-3.5 animate-spin" />
                ) : (
                  <Sparkles className="me-1.5 size-3.5" />
                )}
                {tStores('aiMenu.review.suggestImage')}
              </Button>
            </div>
          </div>

          {/* Product Details & Pricing */}
          <div className="space-y-4 lg:col-span-9">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Name */}
              <div className="space-y-1.5">
                <Label htmlFor={`${basePath}.name`}>
                  {tStores('aiMenu.review.productName')} *
                </Label>
                <Input
                  id={`${basePath}.name`}
                  name={`${basePath}.name`}
                  placeholder={tStores('aiMenu.review.productNamePlaceholder')}
                  value={product.name}
                  onChange={(e) => setFieldValue(`${basePath}.name`, e.target.value)}
                />
                {touched?.name && errors?.name && (
                  <InputError message={String(errors.name)} />
                )}
              </div>

              {/* Store Category */}
              <div className="space-y-1.5">
                <Label>{tStores('aiMenu.review.category')} *</Label>
                <Select
                  value={product.storeCategoryId}
                  onValueChange={(value) =>
                    setFieldValue(`${basePath}.storeCategoryId`, value ?? '')
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={tStores('aiMenu.review.categoryPlaceholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => {
                      const valueId =
                        (category as { storeCategoryId?: number }).storeCategoryId ?? category.id;
                      return (
                        <SelectItem key={valueId} value={String(valueId)}>
                          {category.name}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
                {touched?.storeCategoryId && errors?.storeCategoryId && (
                  <InputError message={String(errors.storeCategoryId)} />
                )}
              </div>
            </div>

            {/* Pricing Mode Switch */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-muted-foreground text-xs font-medium">
                {tStores('aiMenu.review.pricingMode')}:
              </span>
              <Button
                type="button"
                size="sm"
                variant={!product.hasVariants ? 'default' : 'outline'}
                onClick={() => handleTogglePricingMode(false)}
              >
                <DollarSign className="me-1 size-3.5" />
                {tStores('aiMenu.review.singlePrice')}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={product.hasVariants ? 'default' : 'outline'}
                onClick={() => handleTogglePricingMode(true)}
              >
                <Layers className="me-1 size-3.5" />
                {tStores('aiMenu.review.multiPrice')}
              </Button>
            </div>

            {!product.hasVariants ? (
              <div className="max-w-xs space-y-1.5">
                <Label htmlFor={`${basePath}.price`}>
                  {tStores('aiMenu.review.price')} *
                </Label>
                <Input
                  id={`${basePath}.price`}
                  type="number"
                  min="0"
                  step="any"
                  dir="ltr"
                  placeholder={tStores('aiMenu.review.pricePlaceholder')}
                  value={product.price}
                  onChange={(e) => setFieldValue(`${basePath}.price`, e.target.value)}
                />
                {touched?.price && errors?.price && (
                  <InputError message={String(errors.price)} />
                )}
              </div>
            ) : (
              <div className="bg-muted/30 space-y-3 rounded-lg border p-3.5">
                {/* Attribute Selector */}
                <div className="max-w-xs space-y-1.5">
                  <Label>{tStores('aiMenu.review.attribute')} *</Label>
                  <Select
                    value={product.attributeId}
                    onValueChange={(value) => setFieldValue(`${basePath}.attributeId`, value ?? '')}
                  >
                    <SelectTrigger className="bg-background w-full">
                      <SelectValue placeholder={tStores('aiMenu.review.attributePlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      {attributes.map((attr) => (
                        <SelectItem key={attr.id} value={String(attr.id)}>
                          {attr.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {touched?.attributeId && errors?.attributeId && (
                    <InputError message={String(errors.attributeId)} />
                  )}
                </div>

                {/* Variants List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">{tStores('aiMenu.review.optionsLabel')} *</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleAddVariant}
                    >
                      <Plus className="me-1 size-3.5" />
                      {tStores('aiMenu.review.addOption')}
                    </Button>
                  </div>

                  {product.variants.map((variant, vIdx) => {
                    const variantError = Array.isArray(errors?.variants)
                      ? (errors.variants[vIdx] as FormikErrors<{ value: string; price: string }> | undefined)
                      : undefined;
                    const variantTouched = Array.isArray(touched?.variants)
                      ? (touched.variants[vIdx] as FormikTouched<{ value: string; price: string }> | undefined)
                      : undefined;

                    return (
                      <div key={vIdx} className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-start">
                        <div className="sm:col-span-6">
                          <Input
                            placeholder={tStores('aiMenu.review.optionPlaceholder')}
                            value={variant.value}
                            onChange={(e) =>
                              setFieldValue(`${basePath}.variants.${vIdx}.value`, e.target.value)
                            }
                            className="bg-background"
                          />
                          {variantTouched?.value && variantError?.value && (
                            <InputError message={variantError.value} />
                          )}
                        </div>

                        <div className="sm:col-span-4">
                          <Input
                            type="number"
                            min="0"
                            step="any"
                            dir="ltr"
                            placeholder={tStores('aiMenu.review.price')}
                            value={variant.price}
                            onChange={(e) =>
                              setFieldValue(`${basePath}.variants.${vIdx}.price`, e.target.value)
                            }
                            className="bg-background"
                          />
                          {variantTouched?.price && variantError?.price && (
                            <InputError message={variantError.price} />
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            disabled={product.variants.length <= 1}
                            onClick={() => handleRemoveVariant(vIdx)}
                            className="text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}

                  {typeof errors?.variants === 'string' && (
                    <InputError message={errors.variants} />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

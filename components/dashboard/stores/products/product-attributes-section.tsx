'use client';

import React from 'react';
import { FormikErrors, FormikTouched } from 'formik';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/ui/input-error';
import useImports from '@/hooks/use-imports';
import { StoreAttribute } from '@/types/product';

export interface AttributeValueForm {
  value: string;
  price: string;
}

export interface AttributeGroupForm {
  attributeId: string;
  values: AttributeValueForm[];
}

interface ProductAttributesSectionProps {
  attributeGroups: AttributeGroupForm[];
  attributes: StoreAttribute[];
  errors?: FormikErrors<AttributeGroupForm>[] | string;
  touched?: FormikTouched<AttributeGroupForm>[];
  setFieldValue: (field: string, value: unknown, shouldValidate?: boolean) => void;
}

export default function ProductAttributesSection({
  attributeGroups,
  attributes,
  errors,
  touched,
  setFieldValue,
}: ProductAttributesSectionProps) {
  const { tStores } = useImports();

  const handleAddGroup = () => {
    setFieldValue('attributes', [
      ...attributeGroups,
      { attributeId: '', values: [{ value: '', price: '' }] },
    ]);
  };

  const handleRemoveGroup = (index: number) => {
    setFieldValue(
      'attributes',
      attributeGroups.filter((_, i) => i !== index)
    );
  };

  const handleAddValue = (groupIndex: number) => {
    const group = attributeGroups[groupIndex];
    setFieldValue(`attributes.${groupIndex}.values`, [
      ...group.values,
      { value: '', price: '' },
    ]);
  };

  const handleRemoveValue = (groupIndex: number, valueIndex: number) => {
    const group = attributeGroups[groupIndex];
    setFieldValue(
      `attributes.${groupIndex}.values`,
      group.values.filter((_, i) => i !== valueIndex)
    );
  };

  return (
    <div className="bg-muted/30 space-y-4 rounded-xl border p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold">{tStores('products.dialog.attributesTitle')}</h4>
          <p className="text-muted-foreground text-xs">
            {tStores('products.dialog.attributesHint')}
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" onClick={handleAddGroup}>
          <Plus className="me-1.5 size-3.5" />
          {tStores('products.dialog.addAttribute')}
        </Button>
      </div>

      {attributeGroups.map((group, gIdx) => {
        const groupErrors = Array.isArray(errors)
          ? (errors[gIdx] as FormikErrors<AttributeGroupForm> | undefined)
          : undefined;
        const groupTouched = Array.isArray(touched)
          ? (touched[gIdx] as FormikTouched<AttributeGroupForm> | undefined)
          : undefined;

        return (
          <div key={gIdx} className="bg-background space-y-3 rounded-lg border p-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="w-full max-w-xs space-y-1">
                <Select
                  value={group.attributeId}
                  onValueChange={(val) =>
                    setFieldValue(`attributes.${gIdx}.attributeId`, val ?? '')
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
                  onClick={() => handleAddValue(gIdx)}
                >
                  <Plus className="me-1 size-3.5" />
                  {tStores('products.dialog.addValue')}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveGroup(gIdx)}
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
                          setFieldValue(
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
                          setFieldValue(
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
                        onClick={() => handleRemoveValue(gIdx, vIdx)}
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
  );
}

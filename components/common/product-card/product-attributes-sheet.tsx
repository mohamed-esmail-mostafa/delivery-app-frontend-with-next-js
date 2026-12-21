'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AlertCircle, Check, ShoppingBag, ShoppingCart } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import useImports from '@/hooks/use-imports';
import { cn } from '@/lib/utils';
import { Product } from '@/types/product';
import { SelectedCartAttribute } from '@/types/cart';

interface ProductAttributesSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
  onConfirm: (selectedAttribute: SelectedCartAttribute) => void;
}

export default function ProductAttributesSheet({
  open,
  onOpenChange,
  product,
  onConfirm,
}: ProductAttributesSheetProps) {
  const { tProducts, isArabic } = useImports();
  const [selected, setSelected] = useState<SelectedCartAttribute | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setSelected(null);
      setValidationError(null);
    }
  }, [open]);

  const handleSelectOption = (option: SelectedCartAttribute) => {
    setSelected(option);
    setValidationError(null);
  };

  const handleSubmit = () => {
    if (!selected) {
      setValidationError(tProducts('selectAttributeError'));
      return;
    }

    onConfirm(selected);
    onOpenChange(false);
  };

  const currency = tProducts('currency');
  const attributes = product.attributes ?? [];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        // side={isArabic ? 'left' : 'right'}
        side="bottom"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b p-4">
          <div className="flex items-center gap-3 pe-6">
            <div className="bg-muted relative size-14 shrink-0 overflow-hidden rounded-xl border">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <ShoppingBag className="text-muted-foreground size-6" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <SheetTitle className="line-clamp-1 text-base">{product.name}</SheetTitle>
              <SheetDescription className="mt-0.5 text-xs">
                {tProducts('sheetDescription')}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 space-y-5 overflow-y-auto p-4">
          {attributes.map((attribute) => (
            <div key={attribute.id} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">{attribute.name}</h4>
                <Badge variant="outline" className="text-[11px]">
                  {tProducts('requiredAttribute')}
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {(attribute.values ?? []).map((val) => {
                  const isSelected =
                    selected?.attributeId === attribute.id &&
                    (val.id !== undefined
                      ? selected.valueId === val.id
                      : selected.value === val.value);

                  return (
                    <button
                      key={val.id ?? val.value}
                      type="button"
                      onClick={() =>
                        handleSelectOption({
                          attributeId: attribute.id,
                          attributeName: attribute.name,
                          valueId: val.id,
                          value: val.value,
                          price: Number(val.price ?? 0),
                        })
                      }
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl border p-3 text-start transition-all',
                        isSelected
                          ? 'border-primary bg-primary/5 ring-primary/20 ring-2'
                          : 'border-border hover:border-primary/50 hover:bg-muted/40'
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            'flex size-4 items-center justify-center rounded-full border transition-colors',
                            isSelected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-muted-foreground/40'
                          )}
                        >
                          {isSelected && <Check className="size-2.5" />}
                        </span>
                        <span className="text-sm font-medium">{val.value}</span>
                      </div>

                      <span className="text-primary text-sm font-semibold" dir="ltr">
                        {val.price} {currency}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {validationError && (
            <div className="bg-destructive/10 text-destructive flex items-center gap-2 rounded-lg border border-destructive/20 px-3 py-2 text-xs font-medium">
              <AlertCircle className="size-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}
        </div>

        <SheetFooter className="border-t p-4">
          <Button
            type="button"
            className="w-full gap-2"
            size="lg"
            onClick={handleSubmit}
          >
            <ShoppingCart className="size-4" />
            <span>{tProducts('confirmAddToCart')}</span>
            {selected && (
              <span className="ms-1 font-bold" dir="ltr">
                ({selected.price} {currency})
              </span>
            )}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

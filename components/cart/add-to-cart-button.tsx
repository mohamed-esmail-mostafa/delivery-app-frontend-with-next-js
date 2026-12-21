'use client';

import React, { useState } from 'react';
import { Layers, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import useCart from '@/hooks/cart/use-cart';
import useImports from '@/hooks/use-imports';
import { Product } from '@/types/product';
import { SelectedCartAttribute } from '@/types/cart';
import ProductAttributesSheet from '../common/product-card/product-attributes-sheet';

interface AddToCartButtonProps {
  product: Product;
  className?: string;
}

export default function AddToCartButton({ product, className }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const { tProducts } = useImports();
  const [sheetOpen, setSheetOpen] = useState(false);

  const hasSelectableAttributes =
    product.product_type === 'variable' &&
    (product.attributes ?? []).some((attr) => (attr.values?.length ?? 0) > 0);

  const simplePrice =
    product.on_sale && product.sale_price != null
      ? Number(product.sale_price)
      : Number(product.price ?? 0);

  const handleAddClick = () => {
    if (!product.isAvailable) return;

    if (hasSelectableAttributes) {
      setSheetOpen(true);
      return;
    }

    addItem(
      {
        id: product.id,
        storeId: product.storeId,
        name: product.name,
        price: simplePrice,
        image: product.image,
      },
      1
    );

    toast.add({
      title: tProducts('addedToCart', { name: product.name }),
      type: 'success',
    });
  };

  const handleConfirmAttribute = (selectedAttribute: SelectedCartAttribute) => {
    addItem(
      {
        id: product.id,
        storeId: product.storeId,
        name: product.name,
        price: selectedAttribute.price,
        image: product.image,
        selectedAttribute,
      },
      1
    );

    toast.add({
      title: tProducts('addedToCart', {
        name: `${product.name} (${selectedAttribute.value})`,
      }),
      type: 'success',
    });
  };

  return (
    <>
      <Button
        type="button"
        onClick={handleAddClick}
        disabled={!product.isAvailable}
        className={className ?? 'w-full gap-2 rounded-xl'}
      >
        {hasSelectableAttributes ? (
          <>
            <Layers className="size-4" />
            <span>{tProducts('selectOption')}</span>
          </>
        ) : (
          <>
            <ShoppingCart className="size-4" />
            <span>
              {product.isAvailable ? tProducts('addToCart') : tProducts('unavailable')}
            </span>
          </>
        )}
      </Button>

      {hasSelectableAttributes && (
        <ProductAttributesSheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          product={product}
          onConfirm={handleConfirmAttribute}
        />
      )}
    </>
  );
}

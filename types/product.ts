export interface StoreAttribute {
  id: number;
  slug: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductVariantFormItem {
  value: string;
  price: string;
}

export interface ImportedProductFormItem {
  id: string;
  name: string;
  categoryId: string;
  image: string;
  hasVariants: boolean;
  price: string;
  attributeId: string;
  variants: ProductVariantFormItem[];
}

export interface BulkCreateProductItemPayload {
  name: string;
  categoryId: number;
  image?: string;
  price?: number;
  attributeId?: number;
  variants?: {
    value: string;
    price: number;
  }[];
}

export interface BulkCreateProductsPayload {
  storeId: number;
  products: BulkCreateProductItemPayload[];
}

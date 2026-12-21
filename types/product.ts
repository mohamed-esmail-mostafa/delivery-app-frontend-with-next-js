export interface StoreAttribute {
  id: number;
  slug: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductAttributeValue {
  id?: number;
  value: string;
  price: number;
}

export interface ProductAttributeItem {
  id: number;
  name: string;
  slug?: string;
  values: ProductAttributeValue[];
}

export interface Product {
  id: number;
  storeId: number;
  storeCategoryId: number;
  categoryId: number;
  name: string;
  slug: string;
  description?: string | null;
  price?: number | null;
  on_sale?: boolean;
  sale_price?: number | null;
  product_type?: string | null;
  image?: string | null;
  image_id?: string | null;
  isActive: boolean;
  isFeatured: boolean;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
  category?: {
    id: number;
    name: string;
  } | null;
  storeCategory?: {
    id: number;
    name?: string | null;
    categoryId: number;
  } | null;
  attributes?: ProductAttributeItem[];
}

export interface ProductMeta {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  from: number;
  to: number;
  has_next_page: boolean;
  has_previous_page: boolean;
}

export interface PaginatedProducts {
  data: Product[];
  meta: ProductMeta;
}

export interface ProductAttributeDto {
  attributeId: number;
  values: {
    value: string;
    price?: number;
  }[];
}

export interface CreateProductPayload {
  storeId: number;
  storeCategoryId: number;
  name: string;
  description?: string;
  price?: number;
  on_sale?: boolean;
  sale_price?: number;
  product_type?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  isAvailable?: boolean;
  image?: string;
  image_id?: string;
  attributes?: ProductAttributeDto[];
}

export interface UpdateProductPayload extends Partial<CreateProductPayload> {
  id: number;
}

export interface ProductVariantFormItem {
  value: string;
  price: string;
}

export interface ImportedProductFormItem {
  id: string;
  name: string;
  storeCategoryId: string;
  image: string;
  image_id: string;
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

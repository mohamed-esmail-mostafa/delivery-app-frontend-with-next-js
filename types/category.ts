
export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  image_id: string | null;
  storeTypeId: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryFormValues {
  name: string;
  description: string;
  storeTypeId: number;
  image: string;
  image_id: string;
}



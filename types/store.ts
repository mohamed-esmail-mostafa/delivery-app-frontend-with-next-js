export interface StoreMeta {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  from: number;
  to: number;
  has_next_page: boolean;
  has_previous_page: boolean;
}

export interface PaginatedStores {
  success: boolean;
  data: Store[];
  meta: StoreMeta;
}

export interface AssignCategoriesPayload {
  storeId: number;
  categoryIds: number[];
}

export interface Store {
  id: number;
  userId: string;
  placeId: number;
  storeTypeId: number;
  name: string;
  slug: string;
  logo?: string | null;
  logo_id?: string | null;
  address?: string | null;
  phone?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  rating:number;
  isVerified:boolean;
  isActive:boolean;
  isFeatured:boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoreFormValues {
  userId:string,
  name: string;
  placeId: string;
  storeTypeId: string;
  address: string;
  phone: string;
  logo: string;
  latitude: string;
  longitude: string;
  
}

export interface CreateStorePayload {
  userId: string;
  name: string;
  placeId: number;
  storeTypeId: number;
  address?: string;
  phone?: string;
  logo?: string;
  latitude?: number;
  longitude?: number;
}

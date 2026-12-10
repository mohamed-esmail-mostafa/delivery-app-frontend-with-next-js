export interface StoreType {
  id: number
  name_en: string
  name_ar: string
  slug: string
  description: string | null
  image: string | null
  image_id: string | null
  createdAt?: string
  updatedAt?: string
}

export interface StoreTypeFormValues {
  name_en: string
  name_ar: string
  description: string
  image: string
  image_id: string
}

export interface CreateStoreTypePayload {
  name_en: string
  name_ar: string
  description?: string
  image?: string
  image_id?: string
}

export interface UpdateStoreTypePayload {
  name_en?: string
  name_ar?: string
  description?: string
  image?: string | null
  image_id?: string | null
}

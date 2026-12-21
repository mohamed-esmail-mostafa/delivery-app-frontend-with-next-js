export interface Setting {
  id: number
  name_ar: string
  name_en: string | null
  description: string | null
  logo: string | null
  logo_id: string | null
  favicon: string | null
  favicon_id: string | null
  email: string | null
  phone: string | null
  address: string | null
  whatsapp: string | null
  maintenance_mode: boolean
  maintenance_message: string | null
  order_extra_ratio: string | null
  currency_ar:string
  currency_en:string
  createdAt: string
  updatedAt: string
}

export interface SettingFormValues {
  name_ar: string
  name_en: string
  description: string
  logo: string
  logo_id: string
  favicon: string
  favicon_id: string
  email: string
  phone: string
  address: string
  whatsapp: string
  maintenance_mode: boolean
  maintenance_message: string
  order_extra_ratio: string
}

export interface UpdateSettingPayload {
  name_ar: string
  name_en?: string | null
  description?: string | null
  logo?: string | null
  logo_id?: string | null
  favicon?: string | null
  favicon_id?: string | null
  email?: string | null
  phone?: string | null
  address?: string | null
  whatsapp?: string | null
  maintenance_mode?: boolean
  maintenance_message?: string | null
  order_extra_ratio?: string | null
}

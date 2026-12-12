import { StoreType } from "./store-type";

export interface PlaceStoreType {
  placeId: number;
  storeTypeId: number;
  storeType: StoreType;
}

export interface Place {
  id: number;
  name: string;
  slug: string;
  latitude: number | null;
  longitude: number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  storeTypes: PlaceStoreType[];
}


export interface PlaceFormValues {
  name: string;
  store_type_ids: number[];
}

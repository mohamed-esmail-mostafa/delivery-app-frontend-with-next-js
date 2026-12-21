export interface SelectedCartAttribute {
  attributeId: number;
  attributeName: string;
  valueId?: number;
  value: string;
  price: number;
}

export interface CartProduct {
  id: number;
  storeId: number;
  name: string;
  price: number;
  image?: string | null;
  variantKey?: string;
  selectedAttribute?: SelectedCartAttribute;
}

export interface CartItem extends CartProduct {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  hasHydrated: boolean;

  addItem: (product: CartProduct, quantity?: number) => void;

  removeItem: (productId: number, storeId: number, variantKey?: string) => void;

  updateQuantity: (
    productId: number,
    storeId: number,
    quantity: number,
    variantKey?: string
  ) => void;

  increaseQuantity: (productId: number, storeId: number, variantKey?: string) => void;

  decreaseQuantity: (productId: number, storeId: number, variantKey?: string) => void;

  clearCart: () => void;

  setHasHydrated: (value: boolean) => void;
}

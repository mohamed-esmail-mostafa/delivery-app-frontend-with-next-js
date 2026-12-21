export interface CartProduct {
  id: number;
  storeId: number;
  name: string;
  price: number;
  image?: string | null;
}

export interface CartItem extends CartProduct {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  hasHydrated: boolean;

  addItem: (product: CartProduct, quantity?: number) => void;

  removeItem: (productId: number, storeId: number) => void;

  updateQuantity: (
    productId: number,
    storeId: number,
    quantity: number
  ) => void;

  increaseQuantity: (productId: number, storeId: number) => void;

  decreaseQuantity: (productId: number, storeId: number) => void;

  clearCart: () => void;

  setHasHydrated: (value: boolean) => void;
}
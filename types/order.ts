export type PaymentMethod = 'cash' | 'credit_card' | 'vodafone_cash' | 'instapay';

export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'preparing'
  | 'on_the_way'
  | 'delivered'
  | 'cancelled';

export interface AreaOption {
  id: number;
  name: string;
  delivery_fee?: number | string | null;
  price?: number | string | null;
  fee?: number | string | null;
}

export interface OrderItemPayload {
  name: string;
  price: number;
  quantity: number;
  image?: string | null;
  selectedAttribute?: {
    name: string;
    value: string;
    price: number;
  };
}

export interface StoreOrderPayload {
  store_id: number;
  total_price: number;
  items: OrderItemPayload[];
}

export interface CreateOrderPayload {
  customer_name: string;
  phone: string;
  delivery_address: string;
  areaId?: number;
  area_name?: string;
  userId?: string;
  unique_number?: string;
  delivery_fee: number;
  payment_method: PaymentMethod;
  stores: StoreOrderPayload[];
}

export interface CreatedOrderItem {
  id?: number;
  orderId: number;
  name: string;
  price: number | string;
  quantity: number;
  image?: string | null;
  attribute_name?: string | null;
  attribute_value?: string | null;
  attribute_price?: number | string | null;
}

export interface CreatedOrder {
  id: number;
  orderGroupId: number;
  storeId: number;
  total_price: string | number;
  status: OrderStatus;
  delivered_at?: string | null;
  createdAt: string;
  updatedAt: string;
  items: CreatedOrderItem[];
}

export interface CreatedOrderGroup {
  id: number;
  group_code: string;
  userId?: string | null;
  unique_number?: string | null;
  customer_name?: string | null;
  phone?: string | null;
  delivery_address?: string | null;
  areaId?: number | null;
  area_name?: string | null;
  delivery_fee: string | number;
  payment_method: PaymentMethod;
  status: OrderStatus;
  deliveredAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderResponse {
  success: boolean;
  message: string;
  order_group: CreatedOrderGroup;
  orders: CreatedOrder[];
}

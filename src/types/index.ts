export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  unit_label: string;
  stock_quantity: number;
  in_stock: boolean;
  image_url: string;
  origin: string;
  storage_info: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  fulfillment_type: 'delivery' | 'pickup';
  preferred_time: string;
  note: string;
  total_amount: number;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name_snapshot: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
}

export interface OrderWithItems extends Order {
  order_items: OrderItem[];
}

export interface CartItem {
  product_id: string;
  name: string;
  price: number;
  unit_label: string;
  image_url: string;
  quantity: number;
  slug: string;
}

export interface CheckoutFormData {
  customer_name: string;
  phone: string;
  address: string;
  fulfillment_type: 'delivery' | 'pickup';
  preferred_time: string;
  note: string;
}

export const CATEGORIES = [
  'Vegetables',
  'Fruits',
  'Dairy',
  'Snacks',
  'Drinks',
  'Household',
] as const;

export type Category = (typeof CATEGORIES)[number];

export const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'delivered',
  'cancelled',
];

export const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]['value'];

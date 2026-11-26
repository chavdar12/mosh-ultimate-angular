export interface Product {
  title: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface Keyed<T> {
  key: string;
  value: T;
}

export interface Category {
  name: string;
}

export interface AppUser {
  name: string;
  email: string;
  isAdmin: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShoppingCart {
  dateCreated: number;
  items: Record<string, CartItem>;
}

export interface Shipping {
  name: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
}

export interface OrderItem {
  product: { title: string; imageUrl: string; price: number };
  quantity: number;
  totalPrice: number;
}

export interface Order {
  userId: string;
  datePlaced: number;
  shipping: Shipping;
  items: OrderItem[];
  totalPrice: number;
}

export const cartTotals = (cart: ShoppingCart | null) => {
  const items = Object.values(cart?.items ?? {});
  return {
    count: items.reduce((n, i) => n + i.quantity, 0),
    price: items.reduce((sum, i) => sum + i.quantity * i.product.price, 0),
  };
};

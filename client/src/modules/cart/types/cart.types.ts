import { Product } from "@/modules/products/types/products.types";

export type CartType = {
  cartItems: CartItem[];
  totalPrices: number;
};

export type CartItem = {
  id: string;
  quantity: number;
  product: Product;
};

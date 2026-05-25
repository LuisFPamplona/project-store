import { api } from "@/lib/axios";
import { ApiResponse } from "@/shared/types/api.response";
import { CartItem } from "../types/cart.types";

export const getCart = async () => {
  const response = await api.get("/api/cart");

  return response.data;
};

export const addToCart = async (
  productId: string,
): Promise<ApiResponse<CartItem>> => {
  const response = await api.post(`/api/cart`, { productId, quantity: 1 });

  return response.data;
};

export const removeFromCart = async (
  productId: string,
): Promise<ApiResponse<CartItem>> => {
  const response = await api.delete(`/api/cart/${productId}`);

  return response.data;
};

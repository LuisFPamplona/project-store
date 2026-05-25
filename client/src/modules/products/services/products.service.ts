import { api } from "@/lib/axios";
import { Product } from "../types/products.types";
import { ApiResponse } from "@/shared/types/api.response";

export const getProducts = async (): Promise<ApiResponse<Product[]>> => {
  const response = await api.get("/api/products");

  return response.data;
};

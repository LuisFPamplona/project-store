import { api } from "@/lib/axios";

export const getCart = async () => {
  const response = await api.get("/api/cart");

  return response.data;
};

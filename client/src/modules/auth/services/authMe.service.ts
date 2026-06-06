import { api } from "@/lib/axios";
import { ApiResponse } from "@/shared/types/api.response";

export const authMe = async (): Promise<ApiResponse<User>> => {
  const response = await api.get("/api/sessions/me");

  return response.data;
};

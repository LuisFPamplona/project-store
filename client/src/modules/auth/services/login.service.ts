import { api } from "@/lib/axios";
import { ApiResponse } from "@/shared/types/api.response";

export const loginUser = async ({
  email,
  password,
}: User): Promise<ApiResponse<User>> => {
  const response = await api.post(`/api/sessions`, { email, password });

  return response.data;
};

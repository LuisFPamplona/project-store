import { api } from "@/lib/axios";

export const loginUser = async ({ email, password }: User) => {
  const response = await api.post(`/api/sessions`, { email, password });

  return response.data;
};

import { api } from "@/lib/axios";

export const registerUser = async ({ name, email, password }: User) => {
  const response = await api.post(`/api/users`, { name, email, password });

  return response.data;
};

import { api } from "@/lib/axios";

export const logoutUser = async () => {
  const response = await api.post("/api/sessions/logout");

  return response.data;
};

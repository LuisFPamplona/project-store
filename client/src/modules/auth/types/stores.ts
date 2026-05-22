import { LoginRespone } from "./responses";

export type AuthStore = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;

  login: (data: LoginRespone) => void;
  logout: () => void;
};

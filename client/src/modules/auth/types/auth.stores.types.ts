export type AuthStore = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;

  login: (data: LoginRespone) => void;
  logout: () => void;
  restoreSession: () => void;
};

export type LoginRespone = {
  token: string;
  user: User;
};

"use client";

import Loading from "@/components/layout/Loading";
import { AuthContext } from "@/modules/auth/context/AuthContext";
import { authMe } from "@/modules/auth/services/authMe.service";
import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";

interface Props {
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const loadUser = useCallback(async () => {
    try {
      const data = await authMe();

      if (data.success) {
        setUser(data.data);
        return;
      }

      setUser(null);
    } catch (error) {
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  const value = useMemo(
    () => ({
      user,
      setUser,
      authLoading,
      isAuthenticated: !!user,
      loadUser,
    }),
    [user, authLoading],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      {authLoading && <Loading fullScreen />}
    </AuthContext.Provider>
  );
};

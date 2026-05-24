// app/auth-session.tsx

"use client";

import { useEffect } from "react";
import { useAuthStore } from "../stores/auth.stores";

export default function AuthSession() {
  const restoreSession = useAuthStore((state) => state.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  return null;
}

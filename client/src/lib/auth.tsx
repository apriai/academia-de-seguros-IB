import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiRequest, queryClient } from "./queryClient";

type Role = "user" | "admin" | null;

interface AuthContextType {
  role: Role;
  isLoading: boolean;
  authDisabled: boolean;
  login: (password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  role: null,
  isLoading: true,
  authDisabled: false,
  login: async () => ({ success: false }),
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authDisabled, setAuthDisabled] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Not authenticated");
      })
      .then((data) => {
        setRole(data.role);
        setAuthDisabled(Boolean(data.authDisabled));
      })
      .catch(() => setRole(null))
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (password: string) => {
    try {
      const res = await apiRequest("POST", "/api/auth/login", { password });
      const data = await res.json();
      queryClient.clear();
      setRole(data.role);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: "Clave incorrecta" };
    }
  }, []);

  const logout = useCallback(async () => {
    await apiRequest("POST", "/api/auth/logout");
    queryClient.clear();
    setRole(null);
  }, []);

  return (
    <AuthContext.Provider value={{ role, isLoading, authDisabled, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

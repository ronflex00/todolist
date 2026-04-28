import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { loginRequest, meRequest, registerRequest } from "../services/authService";
import type { User } from "../types/auth";
import { clearToken, getToken, setToken } from "../utils/storage";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const boot = async () => {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const me = await meRequest();
        setUser(me);
      } catch {
        clearToken();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    void boot();
  }, []);

  const login = async (email: string, password: string) => {
    const { token, user: nextUser } = await loginRequest(email, password);
    setToken(token);
    setUser(nextUser);
  };

  const register = async (name: string, email: string, password: string) => {
    const { token, user: nextUser } = await registerRequest(name, email, password);
    setToken(token);
    setUser(nextUser);
  };

  const logout = () => {
    clearToken();
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

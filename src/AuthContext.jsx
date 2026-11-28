import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api } from "./api";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }, []);

  const loadProfile = useCallback(async () => {
    try {
      const { data } = await api.get("/users/profile-data");
      setUser(data.data?.user || data.data);
    } catch {
      logout();
    }
  }, [logout]);

  useEffect(() => {
    if (token) loadProfile();
  }, [token, loadProfile]);

  const login = (t) => {
    localStorage.setItem("token", t);
    setToken(t);
  };

  return (
    <Ctx.Provider value={{ token, user, login, logout, setUser, loadProfile }}>
      {children}
    </Ctx.Provider>
  );
}

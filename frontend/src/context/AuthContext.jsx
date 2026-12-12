import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fms_user")); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("fms_token"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    else delete api.defaults.headers.common["Authorization"];
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("fms_token", data.token);
      localStorage.setItem("fms_user", JSON.stringify(data.user));
      return data.user;
    } finally { setLoading(false); }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", payload);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("fms_token", data.token);
      localStorage.setItem("fms_user", JSON.stringify(data.user));
      return data.user;
    } finally { setLoading(false); }
  };

  const logout = () => {
    setToken(null); setUser(null);
    localStorage.removeItem("fms_token");
    localStorage.removeItem("fms_user");
    delete api.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

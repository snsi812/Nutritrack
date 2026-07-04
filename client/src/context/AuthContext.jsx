import { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("nutritrack_token");
    const storedUser = localStorage.getItem("nutritrack_user");

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  function persistSession(token, userData) {
    localStorage.setItem("nutritrack_token", token);
    localStorage.setItem("nutritrack_user", JSON.stringify(userData));
    setUser(userData);
  }

  async function login(email, password) {
    const res = await authAPI.login({ email, password });
    persistSession(res.data.token, res.data.user);
    return res.data.user;
  }

  async function register(name, email, password) {
    const res = await authAPI.register({ name, email, password });
    persistSession(res.data.token, res.data.user);
    return res.data.user;
  }

  function logout() {
    localStorage.removeItem("nutritrack_token");
    localStorage.removeItem("nutritrack_user");
    setUser(null);
  }

  function updateUser(userData) {
    localStorage.setItem("nutritrack_user", JSON.stringify(userData));
    setUser(userData);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}

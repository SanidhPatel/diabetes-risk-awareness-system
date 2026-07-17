import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

// Provides the logged-in user and auth actions to the whole app.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, if we have a token, fetch the current user.
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setLoading(false);

    authService
      .getMe()
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  // Save token + user after login / register.
  const persist = ({ token, user }) => {
    localStorage.setItem("token", token);
    setUser(user);
    return user;
  };

  const login = (data) => authService.login(data).then(persist);
  const register = (data) => authService.register(data).then(persist);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const value = { user, setUser, loading, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook to read the auth context.
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

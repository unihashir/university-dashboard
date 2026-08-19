import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  clearSession,
  getCurrentUser,
  getStoredToken,
  getStoredUser,
  login as loginRequest,
  signup as signupRequest,
  storeSession,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [token, setToken] = useState(getStoredToken);
  const [loading, setLoading] = useState(() => Boolean(getStoredToken()) && !getStoredUser());
  const skipRestore = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      if (skipRestore.current) {
        skipRestore.current = false;
        setLoading(false);
        return;
      }

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getCurrentUser(token);
        if (!cancelled) {
          setUser(profile);
          storeSession(token, profile);
        }
      } catch (error) {
        if (cancelled) return;
        if (error.status === 401) {
          clearSession();
          setToken(null);
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, [token]);

  async function signup(payload) {
    return signupRequest(payload);
  }

  async function login(credentials) {
    const data = await loginRequest(credentials);
    skipRestore.current = true;
    storeSession(data.token, data.user);
    setUser(data.user);
    setToken(data.token);
    setLoading(false);
    return data.user;
  }

  function logout() {
    skipRestore.current = true;
    clearSession();
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user),
      signup,
      login,
      logout,
    }),
    [user, token, loading]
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

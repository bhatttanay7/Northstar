import { createContext, useContext, useMemo, useState } from "react";
import { apiRequest } from "../services/api.js";

const AuthContext = createContext(null);
const STORAGE_KEY = "northstar-session";

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  async function signIn(credentials) {
    const result = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    setSession(result);
  }

  async function signUp(details) {
    const result = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(details),
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    setSession(result);
  }

  function signOut() {
    localStorage.removeItem(STORAGE_KEY);
    setSession(null);
  }

  const value = useMemo(
    () => ({ session, signIn, signUp, signOut }),
    [session],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

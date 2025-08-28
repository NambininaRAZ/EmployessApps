import { useState } from "react";

export function useAuth() {
  const [token, setToken] = useState<string | null>(() => 
    localStorage.getItem("token")
  );

  const saveToken = (tok: string) => {
    localStorage.setItem("token", tok);
    setToken(tok);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return { token, saveToken, logout };
}

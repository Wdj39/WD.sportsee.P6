"use client";

import { createContext, useState } from "react";
import { useRouter } from "next/navigation";
import { login as loginRequest } from "@/services/authService";
import { getToken, setToken, removeToken } from "@/lib/cookies";

// 1) On crée la "boîte" (vide au départ)
const AuthContext = createContext(null);

// 2) Le Provider : il détient l'état et le distribue à toute l'app
export function AuthProvider({ children }) {
  // On restaure la session directement depuis le cookie au 1er rendu.
  // (initialiseur "paresseux" : pas d'effet, donc pas de flash "déconnecté")
  const [token, setTokenState] = useState(() => getToken());
  const [userId, setUserId] = useState(null);
  const router = useRouter();

  // Connexion : appelle l'API, stocke le token (cookie + état)
  async function login(username, password) {
    const data = await loginRequest(username, password); // { token, userId }
    setToken(data.token); // -> cookie (pour le middleware)
    setTokenState(data.token); // -> état React (pour les composants)
    setUserId(data.userId);
    return data;
  }

  // Déconnexion : on efface tout et on renvoie au login
  function logout() {
    removeToken();
    setTokenState(null);
    setUserId(null);
    router.push("/login");
  }

  // 3) Tout ce qu'on rend accessible au reste de l'app
  const value = {
    token,
    userId,
    isAuthenticated: Boolean(token),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
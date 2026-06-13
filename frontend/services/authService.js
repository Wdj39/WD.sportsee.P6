import { API_URL } from "@/services/dataSource";

/**
 * Authentifie l'utilisateur auprès du backend.
 * L'auth est toujours réelle (on a besoin d'un vrai token), indépendamment du mode mock.
 * @returns {Promise<{token: string, userId: string}>}
 */
export async function login(username, password) {
  const res = await fetch(`${API_URL}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (res.status === 401) {
    throw new Error("Identifiant ou mot de passe incorrect.");
  }
  if (!res.ok) {
    throw new Error(`Erreur de connexion (${res.status}).`);
  }
  return res.json(); // { token, userId }
}

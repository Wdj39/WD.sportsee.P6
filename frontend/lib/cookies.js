/**
 * Gestion du token JWT dans un cookie.
 * Le cookie est lisible par le middleware (côté serveur) pour protéger les routes,
 * et envoyé automatiquement à chaque navigation.
 */
export const TOKEN_KEY = "token";

/** Stocke le token (expiration 1 jour, comme le JWT du backend). */
export function setToken(token, days = 1) {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60; // en secondes
  document.cookie = `${TOKEN_KEY}=${encodeURIComponent(
    token
  )}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

/** Récupère le token, ou null s'il n'existe pas. */
export function getToken() {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${TOKEN_KEY}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
}

/** Supprime le token (déconnexion). */
export function removeToken() {
  if (typeof document === "undefined") return;
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0; SameSite=Lax`;
}

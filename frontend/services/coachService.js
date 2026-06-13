// Couche d'accès au Coach IA : envoie l'historique (+ le contexte utilisateur) au backend.

/**
 * Envoie la conversation au coach et renvoie sa réponse (texte).
 * @param {{role: 'user'|'assistant', content: string}[]} messages
 * @param {object|null} userContext - données du profil/courses pour personnaliser (optionnel)
 * @returns {Promise<string>} la réponse du coach
 */
export async function sendChatMessage(messages, userContext) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, userContext }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Le coach est momentanément indisponible.");
  }
  return data.reply;
}

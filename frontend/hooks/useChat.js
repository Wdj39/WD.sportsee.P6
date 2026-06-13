"use client";

import { useState } from "react";
import { sendChatMessage } from "@/services/coachService";

/**
 * Gère l'état de la conversation avec le coach.
 * @param {object|null} userContext - contexte (profil + courses) injecté dans les requêtes
 */
export function useChat(userContext) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function sendMessage(text) {
    const content = (text || "").trim();
    // Garde-fou : pas d'envoi vide, et pas d'envoi multiple pendant le chargement.
    if (!content || loading) return;

    const userMessage = { role: "user", content };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setLoading(true);
    setError(null);

    try {
      const reply = await sendChatMessage(nextMessages, userContext);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return { messages, loading, error, sendMessage };
}

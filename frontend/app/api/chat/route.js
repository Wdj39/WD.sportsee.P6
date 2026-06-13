import {
  MISTRAL_API_URL,
  MISTRAL_MODEL,
  MAX_MESSAGE_LENGTH,
  MAX_HISTORY,
  REQUEST_TIMEOUT_MS,
  SYSTEM_PROMPT,
} from "@/lib/coachConfig";
import { formatCoachContext } from "@/lib/coachContext";

/**
 * POST /api/chat
 * Reçoit l'historique de conversation { messages: [{ role, content }] },
 * interroge l'API Mistral côté serveur, et renvoie { reply }.
 */
export async function POST(request) {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) {
    console.error("[/api/chat] MISTRAL_API_KEY manquante côté serveur");
    return Response.json(
      { error: "Configuration serveur manquante." },
      { status: 500 }
    );
  }

  // 1) Lecture + validation du corps de la requête
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Corps de requête invalide." }, { status: 400 });
  }

  if (!body || !Array.isArray(body.messages)) {
    return Response.json(
      { error: "Le champ 'messages' (tableau) est requis." },
      { status: 400 }
    );
  }

  // 2) Sanitisation : on ne garde que les rôles user/assistant, du texte non vide,
  //    tronqué en longueur, et on limite l'historique transmis.
  const cleaned = body.messages
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    )
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }))
    .filter((m) => m.content.length > 0)
    .slice(-MAX_HISTORY);

  if (cleaned.length === 0) {
    return Response.json({ error: "Aucun message valide." }, { status: 400 });
  }

  // 3) Construction des messages pour Mistral.
  //    On ajoute le prompt système + (si fourni) les données de l'utilisateur.
  const contextText = formatCoachContext(body.userContext);
  const systemContent = contextText
    ? `${SYSTEM_PROMPT}

${contextText}`
    : SYSTEM_PROMPT;
  const messages = [{ role: "system", content: systemContent }, ...cleaned];

  // 4) Appel à l'API Mistral, avec timeout
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const startedAt = Date.now();

  try {
    const res = await fetch(MISTRAL_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MISTRAL_MODEL,
        messages,
        temperature: 0.5,
        max_tokens: 600,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      // On logge le statut uniquement (jamais le contenu, potentiellement sensible).
      console.error(`[/api/chat] Mistral a répondu ${res.status}`);
      if (res.status === 429) {
        return Response.json(
          { error: "Trop de requêtes, réessayez dans un instant." },
          { status: 429 }
        );
      }
      return Response.json(
        { error: "Le coach est momentanément indisponible." },
        { status: 502 }
      );
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      console.error("[/api/chat] Réponse Mistral sans contenu");
      return Response.json({ error: "Réponse vide du coach." }, { status: 502 });
    }

    // Log non sensible : latence + tokens, jamais le contenu ni la clé.
    console.log(
      `[/api/chat] OK en ${Date.now() - startedAt}ms · ${cleaned.length} msg · tokens=${
        data?.usage?.total_tokens ?? "?"
      }`
    );

    return Response.json({ reply });
  } catch (err) {
    if (err.name === "AbortError") {
      console.error(`[/api/chat] Timeout après ${REQUEST_TIMEOUT_MS}ms`);
      return Response.json(
        { error: "Le coach met trop de temps à répondre, réessayez." },
        { status: 504 }
      );
    }
    console.error("[/api/chat] Erreur:", err.message);
    return Response.json({ error: "Une erreur est survenue." }, { status: 500 });
  } finally {
    clearTimeout(timeout);
  }
}

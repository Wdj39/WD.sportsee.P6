/** Helpers de formatage pour l'affichage (dates, durées, nombres). */

/** Minutes -> "27h 15min" (pour "Temps total couru"). */
export function formatDuration(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}min`;
  return `${hours}h ${String(minutes).padStart(2, "0")}min`;
}

/** "2023-06-14" -> "14 juin 2023" (pour "Membre depuis…"). */
export function formatDateFr(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Centimètres -> "1m68" (pour la taille). */
export function formatHeight(cm) {
  const m = Math.floor(cm / 100);
  const rest = cm % 100;
  return `${m}m${String(rest).padStart(2, "0")}`;
}
/** "2025-06-23" -> "23/06/2025". */
export function formatDateShort(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("fr-FR");
}

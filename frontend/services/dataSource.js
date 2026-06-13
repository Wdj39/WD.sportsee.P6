/**
 * Point unique qui décide d'où viennent les données.
 * Changer NEXT_PUBLIC_USE_MOCK dans .env.local suffit à basculer
 * mock <-> API réelle, SANS toucher aux composants ni aux hooks.
 */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export function isMockEnabled() {
  return process.env.NEXT_PUBLIC_USE_MOCK === "true";
}

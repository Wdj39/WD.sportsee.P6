/**
 * Standardisation des sessions d'activité.
 * Renomme les champs de façon homogène et force les types numériques.
 */
export function normalizeActivity(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.map((session) => ({
    date: session.date, // "YYYY-MM-DD"
    distanceKm: Number(session.distance),
    durationMin: Number(session.duration),
    calories: Number(session.caloriesBurned),
    heartRate: {
      min: Number(session.heartRate?.min),
      max: Number(session.heartRate?.max),
      average: Number(session.heartRate?.average),
    },
  }));
}

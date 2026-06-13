/**
 * Helpers d'agrégation : transforment la liste des sessions
 * (déjà normalisées par lib/models/activity.js) en données prêtes pour l'UI.
 * Chaque session ressemble à :
 *   { date, distanceKm, durationMin, calories, heartRate: { min, max, average } }
 */

// --- Utilitaire interne : numéro de semaine ISO d'une date "YYYY-MM-DD" ---
function getWeekKey(dateStr) {
  const d = new Date(dateStr);
  // On ramène au jeudi de la semaine (norme ISO) pour un découpage stable
  const day = (d.getDay() + 6) % 7; // lundi = 0
  d.setDate(d.getDate() - day);
  return d.toISOString().slice(0, 10); // date du lundi -> clé de semaine
}

/**
 * Total des kilomètres par semaine, pour les N dernières semaines.
 * Renvoie : [{ label: "S1", km: 20 }, ...] (prêt pour WeeklyDistanceChart)
 */
export function getWeeklyDistance(sessions, weeks = 4) {
  const byWeek = new Map();
  for (const s of sessions) {
    const key = getWeekKey(s.date);
    byWeek.set(key, (byWeek.get(key) || 0) + s.distanceKm);
  }
  // On trie les semaines par date et on garde les N dernières
  const sorted = [...byWeek.entries()].sort((a, b) =>
    a[0].localeCompare(b[0])
  );
  const last = sorted.slice(-weeks);
  return last.map(([, km], i) => ({
    label: `S${i + 1}`,
    km: Math.round(km),
  }));
}

/**
 * Moyenne des kilomètres hebdo sur les N dernières semaines
 * (pour le titre "18km en moyenne").
 */
export function getAverageWeeklyDistance(sessions, weeks = 4) {
  const weekly = getWeeklyDistance(sessions, weeks);
  if (weekly.length === 0) return 0;
  const total = weekly.reduce((sum, w) => sum + w.km, 0);
  return Math.round(total / weekly.length);
}

/**
 * Total des calories brûlées sur toutes les sessions.
 * (info absente de /api/user-info, on la dérive ici)
 */
export function getTotalCalories(sessions) {
  return sessions.reduce((sum, s) => sum + s.calories, 0);
}

/**
 * Nombre de jours de repos = jours sans aucune session
 * entre la 1re et la dernière session.
 */
export function getRestDays(sessions) {
  if (sessions.length === 0) return 0;
  const dates = sessions.map((s) => s.date).sort();
  const first = new Date(dates[0]);
  const last = new Date(dates[dates.length - 1]);
  const totalDays =
    Math.round((last - first) / (1000 * 60 * 60 * 24)) + 1;
  const activeDays = new Set(dates).size;
  return Math.max(totalDays - activeDays, 0);
}

/**
 * Fréquence cardiaque MOYENNE par jour de la semaine (sur toutes les sessions).
 * Pour chaque jour (Lun→Dim), on moyenne min / max / average de toutes les
 * sessions tombées ce jour-là.
 * Renvoie : [{ day: "Lun", min, max, average }, ...]
 */
export function getHeartRateByDay(sessions) {
  const labels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  // Un "seau" par jour pour accumuler les valeurs
  const buckets = labels.map(() => ({ min: [], max: [], average: [] }));

  for (const s of sessions) {
    const dayIndex = (new Date(s.date).getDay() + 6) % 7; // lundi = 0
    buckets[dayIndex].min.push(s.heartRate.min);
    buckets[dayIndex].max.push(s.heartRate.max);
    buckets[dayIndex].average.push(s.heartRate.average);
  }

  // Moyenne d'un tableau (ou null si le jour n'a aucune session)
  const avg = (arr) =>
    arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null;

  return labels.map((day, i) => ({
    day,
    min: avg(buckets[i].min),
    max: avg(buckets[i].max),
    average: avg(buckets[i].average),
  }));
}

/**
 * Fréquence cardiaque moyenne globale (moyenne des "average" de toutes les sessions).
 */
export function getAverageHeartRate(sessions) {
  if (!sessions.length) return 0;
  const sum = sessions.reduce((s, x) => s + x.heartRate.average, 0);
  return Math.round(sum / sessions.length);
}

/**
 * Stats de la semaine la plus récente ayant de l'activité.
 * Renvoie { sessions, durationMin, distanceKm, weekStart, weekEnd }.
 */
export function getCurrentWeekStats(sessions) {
  if (sessions.length === 0)
    return { sessions: 0, durationMin: 0, distanceKm: 0, weekStart: null, weekEnd: null };

  const sorted = [...sessions].sort((a, b) => a.date.localeCompare(b.date));
  const lastDate = new Date(sorted[sorted.length - 1].date);
  const dayOfWeek = (lastDate.getDay() + 6) % 7; // lundi = 0
  const monday = new Date(lastDate);
  monday.setDate(lastDate.getDate() - dayOfWeek);
  const mondayKey = monday.toISOString().slice(0, 10);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const sundayKey = sunday.toISOString().slice(0, 10);

  const week = sorted.filter((s) => s.date >= mondayKey && s.date <= sundayKey);
  return {
    sessions: week.length,
    durationMin: week.reduce((sum, s) => sum + s.durationMin, 0),
    distanceKm: Math.round(week.reduce((sum, s) => sum + s.distanceKm, 0) * 10) / 10,
    weekStart: mondayKey,
    weekEnd: sundayKey,
  };
}

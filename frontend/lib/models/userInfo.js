/**
 * Standardisation des données de profil.
 * Transforme la réponse brute (API ou mock) en un modèle stable et typé,
 * utilisable directement par l'UI. Si l'API change un champ, on corrige ICI uniquement.
 */
export function normalizeUserInfo(raw) {
  if (!raw || !raw.profile) {
    throw new Error("Réponse user-info invalide");
  }
  const p = raw.profile;
  const s = raw.statistics ?? {};

  return {
    firstName: p.firstName,
    lastName: p.lastName,
    fullName: `${p.firstName} ${p.lastName}`,
    memberSince: p.createdAt, // ISO ; formatage FR fait dans lib/format.js (étape 5)
    age: p.age,
    gender: p.gender ?? null, // peut être absent selon la source
    height: p.height, // cm
    weight: p.weight, // kg
    profilePicture: p.profilePicture,
    stats: {
      totalDistanceKm: Number(s.totalDistance), // l'API renvoie une string -> Number
      totalSessions: Number(s.totalSessions),
      totalDurationMin: Number(s.totalDuration),
    },
    weeklyGoal: raw.weeklyGoal ?? null,
  };
}

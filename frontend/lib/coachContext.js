// Construit et formate le contexte utilisateur injecté dans le prompt du coach.

const MAX_RUNS = 10; // on ne transmet que les 10 dernières courses (évite la surcharge)

/**
 * Construit un objet compact à partir du profil + des sessions (appelé côté client).
 * On ne sélectionne que les champs utiles au coaching.
 */
export function buildCoachContext(user, sessions) {
  if (!user) return null;

  const recentRuns = (sessions || [])
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date)) // plus récentes d'abord
    .slice(0, MAX_RUNS)
    .map((s) => ({
      date: s.date,
      distanceKm: s.distanceKm,
      durationMin: s.durationMin,
      avgHeartRate: s.heartRate?.average ?? null,
    }));

  return {
    firstName: user.firstName ?? null,
    age: user.age ?? null,
    weight: user.weight ?? null,
    height: user.height ?? null,
    weeklyGoal: user.weeklyGoal ?? null,
    totals: {
      sessions: user.stats?.totalSessions ?? null,
      distanceKm: user.stats?.totalDistanceKm ?? null,
    },
    recentRuns,
  };
}

/**
 * Transforme le contexte en texte lisible pour l'IA (appelé côté serveur).
 * Renvoie une chaîne vide si aucun contexte n'est fourni.
 */
export function formatCoachContext(ctx) {
  if (!ctx || typeof ctx !== "object") return "";

  const lines = [
    "DONNÉES DE L'UTILISATEUR (sers-t'en pour personnaliser tes conseils ; ne les invente jamais) :",
  ];

  if (ctx.firstName) lines.push(`- Prénom : ${ctx.firstName}`);

  const profil = [];
  if (ctx.age) profil.push(`${ctx.age} ans`);
  if (ctx.height) profil.push(`${ctx.height} cm`);
  if (ctx.weight) profil.push(`${ctx.weight} kg`);
  if (profil.length) lines.push(`- Profil : ${profil.join(", ")}`);

  if (ctx.weeklyGoal) lines.push(`- Objectif : ${ctx.weeklyGoal} course(s) par semaine`);

  if (ctx.totals && ctx.totals.sessions != null) {
    lines.push(`- Total : ${ctx.totals.sessions} sessions, ${ctx.totals.distanceKm} km au compteur`);
  }

  if (Array.isArray(ctx.recentRuns) && ctx.recentRuns.length) {
    lines.push("- Dernières courses (date · distance · durée · FC moyenne) :");
    ctx.recentRuns.slice(0, MAX_RUNS).forEach((r) => {
      lines.push(
        `  • ${r.date} · ${r.distanceKm} km · ${r.durationMin} min · ${r.avgHeartRate ?? "?"} BPM`
      );
    });
  }

  return lines.join("\n");
}

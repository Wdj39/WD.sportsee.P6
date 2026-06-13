"use client";

import { useEffect, useState } from "react";
import { getUserActivity } from "@/services/userService";
import { useAuth } from "@/hooks/useAuth";

// Plage large : on récupère tout l'historique disponible.
// (Le backend exclut automatiquement les dates futures.)
const START_WEEK = "2020-01-01";
const END_WEEK = "2100-01-01";

/** Charge les sessions d'activité (avec le token d'auth). */
export function useUserActivity() {
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    getUserActivity({ token, startWeek: START_WEEK, endWeek: END_WEEK })
      .then((sessions) => {
        if (active) setData(sessions);
      })
      .catch((err) => {
        if (active) setError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  return { data, loading, error };
}
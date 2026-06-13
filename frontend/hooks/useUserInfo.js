"use client";

import { useEffect, useState } from "react";
import { getUserInfo } from "@/services/userService";
import { useAuth } from "@/hooks/useAuth";

/** Charge le profil + les statistiques de l'utilisateur (avec le token d'auth). */
export function useUserInfo() {
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    getUserInfo({ token })
      .then((info) => {
        if (active) setData(info);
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
import userInfoMock from "@/mocks/userInfo.mock.json";
import userActivityMock from "@/mocks/userActivity.mock.json";
import { normalizeUserInfo } from "@/lib/models/userInfo";
import { normalizeActivity } from "@/lib/models/activity";
import { isMockEnabled, API_URL } from "@/services/dataSource";

/** Petit wrapper fetch ; le token sera fourni par le contexte d'auth (étapes 3-4). */
async function fetchJson(path, { token } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error(`Erreur API ${res.status}`);
  return res.json();
}

/** Profil + statistiques de l'utilisateur (déjà standardisés). */
export async function getUserInfo({ token } = {}) {
  const raw = isMockEnabled()
    ? userInfoMock
    : await fetchJson("/api/user-info", { token });
  return normalizeUserInfo(raw);
}

/** Sessions d'activité entre deux dates (déjà standardisées). */
export async function getUserActivity({ token, startWeek, endWeek } = {}) {
  const raw = isMockEnabled()
    ? userActivityMock
    : await fetchJson(
        `/api/user-activity?startWeek=${startWeek}&endWeek=${endWeek}`,
        { token }
      );
  return normalizeActivity(raw);
}

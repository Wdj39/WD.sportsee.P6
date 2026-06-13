"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CoachBanner from "@/components/dashboard/CoachBanner";
import ProfileSummary from "@/components/dashboard/ProfileSummary";
import ChartCard from "@/components/dashboard/ChartCard";
import WeekStatCard from "@/components/dashboard/WeekStatCard";
import WeeklyDistanceChart from "@/components/charts/WeeklyDistanceChart";
import HeartRateChart from "@/components/charts/HeartRateChart";
import GoalDonutChart from "@/components/charts/GoalDonutChart";
import { useUserActivity } from "@/hooks/useUserActivity";
import { useUserInfo } from "@/hooks/useUserInfo";
import {
  getWeeklyDistance,
  getAverageWeeklyDistance,
  getHeartRateByDay,
  getAverageHeartRate,
  getCurrentWeekStats,
} from "@/lib/aggregate";
import { formatDateShort } from "@/lib/format";
import styles from "./dashboard.module.css";

export default function DashboardPage() {
  const { data: sessions, loading: l1, error: e1 } = useUserActivity();
  const { data: user, loading: l2, error: e2 } = useUserInfo();

  if (l1 || l2)
    return (
      <>
        <Header />
        <main className={styles.main}>
          <p className={styles.state}>Chargement…</p>
        </main>
      </>
    );

  if (e1 || e2 || !sessions || !user)
    return (
      <>
        <Header />
        <main className={styles.main}>
          <p className={styles.state}>Erreur de chargement des données.</p>
        </main>
      </>
    );

  const weeklyData = getWeeklyDistance(sessions, 4);
  const avgKm = getAverageWeeklyDistance(sessions, 4);
  const heartRateData = getHeartRateByDay(sessions);
  const avgBpm = getAverageHeartRate(sessions);
  const week = getCurrentWeekStats(sessions);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <CoachBanner />
        <ProfileSummary user={user} />

        <section>
          <h2 className={styles.sectionTitle}>Vos dernières performances</h2>
          <div className={styles.perfGrid}>
            <ChartCard
              title={`${avgKm}km en moyenne`}
              subtitle="Total des kilomètres 4 dernières semaines"
              titleColor="var(--color-primary)"
            >
              <WeeklyDistanceChart data={weeklyData} />
            </ChartCard>
            <ChartCard
              title={`${avgBpm} BPM`}
              subtitle="Fréquence cardiaque moyenne"
              titleColor="var(--color-accent-red)"
            >
              <HeartRateChart data={heartRateData} />
            </ChartCard>
          </div>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Cette semaine</h2>
          <p className={styles.sectionSub}>
            Du {formatDateShort(week.weekStart)} au {formatDateShort(week.weekEnd)}
          </p>
          <div className={styles.weekGrid}>
            <div className={styles.donutCard}>
              <p className={styles.donutTitle}>
                <span className={styles.donutBig}>x{week.sessions}</span> sur objectif
                de {user.weeklyGoal}
              </p>
              <p className={styles.donutSub}>Courses hebdomadaire réalisées</p>
              <GoalDonutChart done={week.sessions} goal={user.weeklyGoal} />
            </div>
            <div className={styles.weekRight}>
              <WeekStatCard
                label="Durée d'activité"
                value={week.durationMin}
                unit="minutes"
                valueColor="var(--color-primary)"
              />
              <WeekStatCard
                label="Distance"
                value={week.distanceKm}
                unit="kilomètres"
                valueColor="var(--color-accent-red)"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

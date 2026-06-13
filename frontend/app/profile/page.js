"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/profile/StatCard";
import { useUserInfo } from "@/hooks/useUserInfo";
import { useUserActivity } from "@/hooks/useUserActivity";
import { formatDuration, formatDateFr, formatHeight } from "@/lib/format";
import { getTotalCalories, getRestDays } from "@/lib/aggregate";
import styles from "./profile.module.css";

export default function ProfilePage() {
  const { data: user, loading: l1, error: e1 } = useUserInfo();
  const { data: sessions, loading: l2, error: e2 } = useUserActivity();

  if (l1 || l2) return <><Header /><main className={styles.main}><p>Chargement…</p></main></>;
  if (e1 || e2) return <><Header /><main className={styles.main}><p>Erreur de chargement.</p></main></>;

  const totalCalories = getTotalCalories(sessions);
  const restDays = getRestDays(sessions);
  const genderLabel =
    user.gender === "female" ? "Femme" : user.gender === "male" ? "Homme" : "Non renseigné";

  return (
    <>
      <Header />
      <main className={styles.main}>
        {/* Colonne gauche : profil */}
        <section className={styles.left}>
          <div className={styles.profileCard}>
            <Image
              src={user.profilePicture}
              alt={user.fullName}
              width={110}
              height={110}
              className={styles.avatar}
              unoptimized
              priority
            />
            <div>
              <h2 className={styles.name}>{user.fullName}</h2>
              <p className={styles.member}>
                Membre depuis le {formatDateFr(user.memberSince)}
              </p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <h3>Votre profil</h3>
            <hr />
            <p>Âge : {user.age}</p>
            <p>Genre : {genderLabel}</p>
            <p>Taille : {formatHeight(user.height)}</p>
            <p>Poids : {user.weight}kg</p>
          </div>
        </section>

        {/* Colonne droite : statistiques */}
        <section className={styles.right}>
          <h2 className={styles.statsTitle}>Vos statistiques</h2>
          <p className={styles.statsSince}>
            depuis le {formatDateFr(user.memberSince)}
          </p>
          <div className={styles.statsGrid}>
            <StatCard label="Temps total couru" value={formatDuration(user.stats.totalDurationMin)} />
            <StatCard label="Calories brûlées" value={totalCalories} unit="cal" />
            <StatCard label="Distance totale parcourue" value={user.stats.totalDistanceKm} unit="km" />
            <StatCard label="Nombre de jours de repos" value={restDays} unit="jours" />
            <StatCard label="Nombre de sessions" value={user.stats.totalSessions} unit="sessions" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
import Image from "next/image";
import { formatDateFr } from "@/lib/format";
import styles from "./ProfileSummary.module.css";

/** Carte de résumé profil (haut du dashboard) : identité + distance totale. */
export default function ProfileSummary({ user }) {
  return (
    <section className={styles.card}>
      <div className={styles.identity}>
        <Image
          src={user.profilePicture}
          alt={user.fullName}
          width={90}
          height={90}
          className={styles.avatar}
          unoptimized
        />
        <div>
          <h2 className={styles.name}>{user.fullName}</h2>
          <p className={styles.member}>
            Membre depuis le {formatDateFr(user.memberSince)}
          </p>
        </div>
      </div>

      <div className={styles.distanceCard}>
        <span className={styles.distanceLabel}>Distance totale parcourue</span>
        <span className={styles.distanceValue}>{user.stats.totalDistanceKm} km</span>
      </div>
    </section>
  );
}

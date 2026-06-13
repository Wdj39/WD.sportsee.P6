import Link from "next/link";
import styles from "./CoachBanner.module.css";

/** Bannière "Coach AI" : invite à démarrer une conversation avec le coach. */
export default function CoachBanner() {
  return (
    <section className={styles.banner}>
      <p className={styles.text}>
        <span className={styles.spark}>✦</span>
        Posez vos questions sur votre programme, vos performances ou vos objectifs.
      </p>
      <Link href="/coach" className={styles.cta}>
        Lancer une conversation
      </Link>
    </section>
  );
}
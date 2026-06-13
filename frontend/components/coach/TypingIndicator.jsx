import styles from "./TypingIndicator.module.css";

/** Indicateur "le coach écrit…" : icône ✦ + points animés. */
export default function TypingIndicator() {
  return (
    <div className={styles.row}>
      <span className={styles.spark}>✦</span>
      <div className={styles.dots}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

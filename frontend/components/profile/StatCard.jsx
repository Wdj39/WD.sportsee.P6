import styles from "./StatCard.module.css";

/**
 * Carte de statistique bleue.
 * @param {{ label: string, value: string|number, unit?: string }} props
 */
export default function StatCard({ label, value, unit }) {
  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>
        {value}
        {unit && <span className={styles.unit}> {unit}</span>}
      </p>
    </div>
  );
}
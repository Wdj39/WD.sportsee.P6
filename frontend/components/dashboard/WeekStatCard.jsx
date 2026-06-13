import styles from "./WeekStatCard.module.css";

/** Petite carte blanche "label + grande valeur" (durée, distance...). */
export default function WeekStatCard({ label, value, unit, valueColor }) {
  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value} style={valueColor ? { color: valueColor } : undefined}>
        {value}
        {unit && <span className={styles.unit}> {unit}</span>}
      </p>
    </div>
  );
}

import styles from "./ChartCard.module.css";

/** Carte blanche qui enveloppe un graphique avec un titre + sous-titre. */
export default function ChartCard({ title, subtitle, titleColor, children }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title} style={titleColor ? { color: titleColor } : undefined}>
        {title}
      </h3>
      <p className={styles.subtitle}>{subtitle}</p>
      <div className={styles.chart}>{children}</div>
    </div>
  );
}

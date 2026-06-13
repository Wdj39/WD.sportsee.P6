import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>©Sportsee Tous droits réservés</span>
      <span className={styles.links}>
        <span>Conditions générales</span>
        <span>Contact</span>
      </span>
    </footer>
  );
}

import styles from "./ChatMessage.module.css";

/** Une bulle de message : utilisateur (à droite) ou coach (à gauche, avec l'icône ✦). */
export default function ChatMessage({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={`${styles.row} ${isUser ? styles.rowUser : styles.rowCoach}`}>
      {!isUser && <span className={styles.spark}>✦</span>}
      <div className={`${styles.bubble} ${isUser ? styles.user : styles.coach}`}>
        {content}
      </div>
    </div>
  );
}

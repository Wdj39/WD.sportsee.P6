import styles from "./SuggestionChips.module.css";

const SUGGESTIONS = [
  "Comment améliorer mon endurance ?",
  "Que signifie mon score de récupération ?",
  "Peux-tu m'expliquer mon dernier graphique ?",
];

/** Les 3 suggestions de questions (cliquer en envoie une). */
export default function SuggestionChips({ onPick, disabled }) {
  return (
    <div className={styles.chips}>
      {SUGGESTIONS.map((text) => (
        <button
          key={text}
          type="button"
          className={styles.chip}
          onClick={() => onPick(text)}
          disabled={disabled}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

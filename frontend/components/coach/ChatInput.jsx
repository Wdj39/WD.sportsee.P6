"use client";

import { useState } from "react";
import { MAX_MESSAGE_LENGTH } from "@/lib/coachConfig";
import styles from "./ChatInput.module.css";

/** Zone de saisie : textarea + bouton d'envoi. Entrée envoie, Maj+Entrée saute une ligne. */
export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  function submit() {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <div className={styles.wrapper}>
      <span className={styles.spark}>✦</span>
      <textarea
        className={styles.input}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Comment puis-je vous aider ?"
        rows={1}
        maxLength={MAX_MESSAGE_LENGTH}
        disabled={disabled}
      />
      <button
        type="button"
        className={styles.send}
        onClick={submit}
        disabled={disabled || value.trim().length === 0}
        aria-label="Envoyer"
      >
        ↑
      </button>
    </div>
  );
}

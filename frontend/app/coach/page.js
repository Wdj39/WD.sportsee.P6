"use client";

import { useEffect, useRef } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatMessage from "@/components/coach/ChatMessage";
import TypingIndicator from "@/components/coach/TypingIndicator";
import SuggestionChips from "@/components/coach/SuggestionChips";
import ChatInput from "@/components/coach/ChatInput";
import { useChat } from "@/hooks/useChat";
import { useUserInfo } from "@/hooks/useUserInfo";
import { useUserActivity } from "@/hooks/useUserActivity";
import { buildCoachContext } from "@/lib/coachContext";
import styles from "./coach.module.css";

export default function CoachPage() {
  // On récupère les données de l'utilisateur pour personnaliser le coach.
  const { data: user } = useUserInfo();
  const { data: sessions } = useUserActivity();
  const userContext = buildCoachContext(user, sessions);

  const { messages, loading, error, sendMessage } = useChat(userContext);
  const bottomRef = useRef(null);
  const isEmpty = messages.length === 0;

  // Auto-scroll vers le dernier message à chaque nouveau message / chargement.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.chatCard}>
          <div className={styles.messages}>
            {isEmpty && (
              <div className={styles.empty}>
                <span className={styles.emptySpark}>✦</span>
                <p>Bonjour ! Je suis votre coach SportSee. Posez-moi vos questions
                  sur votre entraînement, votre nutrition ou votre récupération.</p>
              </div>
            )}

            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} />
            ))}

            {loading && <TypingIndicator />}

            {error && <p className={styles.error}>{error}</p>}

            <div ref={bottomRef} />
          </div>

          <div className={styles.composer}>
            <ChatInput onSend={sendMessage} disabled={loading} />
            {isEmpty && <SuggestionChips onPick={sendMessage} disabled={loading} />}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

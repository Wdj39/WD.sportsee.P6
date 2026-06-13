"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import styles from "./login.module.css";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(username, password);
      const from = searchParams.get("from") || "/dashboard";
      router.push(from);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Transformez vos stats en résultats</h1>
      <h2 className={styles.subtitle}>Se connecter</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Identifiant
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="sophiemartin"
            autoComplete="username"
            required
          />
        </label>

        <label className={styles.label}>
          Mot de passe
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? "Connexion…" : "Se connecter"}
        </button>
      </form>

      <p className={styles.hint}>
        Comptes de test : sophiemartin / password123 · emmaleroy / password789 ·
        marcdubois / password456
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className={styles.page}>
      <section className={styles.left}>
        <div className={styles.logo}>SPORTSEE</div>
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </section>

      <aside className={styles.right}>
        <p className={styles.overlay}>
          Analysez vos performances en un clin d&apos;œil, suivez vos progrès et
          atteignez vos objectifs.
        </p>
      </aside>
    </main>
  );
}

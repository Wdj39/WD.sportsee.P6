"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import styles from "./Header.module.css";

/** Barre de navigation principale (pages authentifiées). */
export default function Header() {
  const pathname = usePathname();
  const { logout } = useAuth();          // ← AJOUT : logout() vient du contexte

  const isActive = (href) => pathname === href;

  return (
    <header className={styles.header}>
      <Link href="/dashboard" className={styles.logo}>
        SPORTSEE
      </Link>

      <nav className={styles.nav}>
        <Link
          href="/dashboard"
          className={`${styles.link} ${isActive("/dashboard") ? styles.active : ""}`}
        >
          Dashboard
        </Link>

        <Link
          href="/coach"
          className={`${styles.link} ${isActive("/coach") ? styles.active : ""}`}
        >
          Coach AI
        </Link>

        <Link
          href="/profile"
          className={`${styles.link} ${isActive("/profile") ? styles.active : ""}`}
        >
          Mon profil
        </Link>

        <span className={styles.separator} aria-hidden="true" />

        <button type="button" onClick={logout} className={styles.logout}>
          Se déconnecter
        </button>
      </nav>
    </header>
  );
}
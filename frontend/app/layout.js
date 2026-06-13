import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = {
  title: "SportSee — Tableau de bord",
  description:
    "Suivez vos performances sportives : sessions, distances, calories et fréquence cardiaque.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
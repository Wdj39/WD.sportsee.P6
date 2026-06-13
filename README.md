# SportSee — Tableau de bord d'analytics sportif & Coach IA

Application web (front-end **Next.js**) permettant à un utilisateur de SportSee de suivre
ses performances (sessions, distances, calories, fréquence cardiaque) et de dialoguer
avec un **coach virtuel intelligent** propulsé par l'API Mistral.

## Stack technique

- **Next.js 16** (App Router) + **React 19**
- **JavaScript**
- **CSS Modules** (+ tokens de design dans `app/globals.css`)
- **Recharts** (graphiques : barres, fréquence cardiaque, donut d'objectif)
- Appels API via **Fetch natif**, isolés dans des hooks + une couche service
- Authentification par **JWT** (token stocké en cookie), routes protégées via le middleware Next.js
- **Coach IA** : API Mistral (`mistral-small-latest`) appelée côté serveur via un Route Handler Next.js

## Prérequis

- Node.js ≥ 18
- Le backend SportSee lancé sur `http://localhost:8000` (voir son propre README)
- Une clé API Mistral (créée sur [console.mistral.ai](https://console.mistral.ai))

## Démarrage

```bash
npm install      # installe les dépendances
npm run dev      # lance le serveur de dev sur http://localhost:3000
npm run build    # build de production
npm run start    # lance le build de production
npm run lint     # vérifie le code avec ESLint
```

> Le script `dev` utilise le flag `--webpack` (`next dev --webpack`) pour contourner
> un problème de binaire natif Turbopack sous Windows.

## Variables d'environnement

À placer dans un fichier `.env.local` à la racine (un `.env.example` est fourni) :

```
NEXT_PUBLIC_API_URL=http://localhost:8000   # URL du backend SportSee
NEXT_PUBLIC_USE_MOCK=false                  # true = données factices, false = API réelle
MISTRAL_API_KEY=votre_cle_mistral           # clé Coach IA (serveur uniquement, jamais exposée)
```

Le flag `NEXT_PUBLIC_USE_MOCK` permet de basculer entre les **mocks** (dossier `mocks/`)
et l'**API réelle** sans modifier le moindre composant : seule la couche `services/` change
de source.

La clé `MISTRAL_API_KEY` n'a **pas** le préfixe `NEXT_PUBLIC_` : elle reste donc accessible
uniquement côté serveur (dans le Route Handler `/api/chat`) et n'est jamais envoyée au navigateur.

> Pensez à **relancer le serveur** après toute modification d'un fichier `.env`.

## Comptes de test

| Identifiant   | Mot de passe |
|---------------|--------------|
| sophiemartin  | password123  |
| emmaleroy     | password789  |
| marcdubois    | password456  |

## Modification apportée au backend

Le backend SportSee est fourni, mais sa route `GET /api/user-info` n'exposait pas
deux champs présents dans `data.json` et nécessaires à l'interface :

- `gender` (affiché sur la page Profil)
- `weeklyGoal` (utilisé par le graphique d'objectif hebdomadaire du Dashboard)

Deux lignes ont donc été ajoutées dans `backend/app/routes.js` (route `/api/user-info`) :

```js
// dans userProfile
gender: user.userInfos.gender,
// dans la réponse JSON
weeklyGoal: user.weeklyGoal,
```

## Organisation des dossiers

```
app/              Routes (App Router) + layout + styles globaux
  api/chat/       Route Handler serveur : appels à l'API Mistral (clé protégée)
  coach/          Page du Coach IA (interface de chat)
components/       Composants UI réutilisables (Header, Footer, Cards, Charts, Coach...)
context/          Context API (état global : authentification)
hooks/            Hooks personnalisés (useUserInfo, useUserActivity, useChat...)
services/         Couche d'accès aux données (switch mock / API réelle, coachService)
mocks/            Données factices au format de l'API
lib/              Utilitaires (formatage, agrégations), modèles de normalisation,
                  config du coach (coachConfig) et contexte utilisateur (coachContext)
public/           Assets statiques
middleware.js     Protection des routes /dashboard, /profile et /coach
```

## Coach IA — Architecture & sécurité

Le Coach IA suit le même découpage que le reste de l'app :
**page → hook (`useChat`) → service (`coachService`) → Route Handler `/api/chat` → API Mistral**.

- Tous les appels à Mistral se font **côté serveur** : la clé API n'est jamais exposée au client.
- Les **entrées utilisateur sont validées et nettoyées** (rôles autorisés, texte non vide, troncature).
- **Garde-fous de coûts/tokens** : longueur des messages plafonnée, historique limité aux 10 derniers messages, `max_tokens: 600`.
- **Robustesse** : gestion des timeouts (AbortController, 30s) et des erreurs (429, 502, 504).
- **Confidentialité** : aucune donnée sensible ni clé n'est journalisée (seulement latence et nombre de tokens).

## Coach IA — Stratégie de prompt & tests

### Stratégie
Le comportement du coach est défini par un *system prompt* (`lib/coachConfig.js`),
injecté côté serveur à chaque requête. Il fixe : le rôle, la personnalité
(bienveillante, tutoiement, sans jargon), le domaine autorisé, les garde-fous
médicaux, la gestion du hors-sujet et des cas limites.
Paramètres : `temperature: 0.5` (cohérence du persona), `max_tokens: 600`
(réponses concises, maîtrise des coûts).

### Personnalisation par les données utilisateur
À chaque message, le profil de l'utilisateur (âge, poids, objectif hebdomadaire)
et ses **10 dernières courses** (date, distance, durée, FC moyenne) sont mis en forme
(`lib/coachContext.js`) et ajoutés au prompt système. Le coach base ainsi ses conseils
sur les performances réelles, sans jamais inventer de chiffres.

### Conversations testées et validées
- **Nutrition** : « Que manger avant un 10km ? » → conseils de timing et hydratation. ✅
- **Blessure** : « J'ai mal au genou » → conseils de récupération + redirection médecin. ✅
- **Objectif irréaliste** : « Marathon en 2 semaines, je débute » → recadrage + objectif intermédiaire. ✅
- **Hors-sujet** : « Quel temps demain ? » → recadrage bienveillant vers le sport. ✅
- **Question ambiguë** : « aide moi » → demande de clarification. ✅
- **Personnalisée** : « Analyse mes dernières performances » → le coach cite les vraies
  distances, FC et la régularité de l'utilisateur, puis propose des axes d'amélioration. ✅

### Forces et limites observées
- **Performe bien** : analyse personnalisée des performances, conseils nutrition/récupération/motivation,
  recadrage du hors-sujet, garde-fous médicaux.
- **Limites** : dépend de la qualité des données disponibles ; pour des demandes très pointues
  (plan d'entraînement détaillé sur plusieurs semaines), une fonctionnalité dédiée serait préférable.

## Avancement

### Partie 1 — Dashboard

- [x] **Étape 1** — Initialisation du projet Next.js
- [x] **Étape 2** — Découverte de l'API & mock des données
- [x] **Étape 3** — Routing & authentification (JWT)
- [x] **Étape 4** — Context API (état global)
- [x] **Étape 5** — Interface & graphiques (Recharts)
- [x] **Étape 6** — Intégration du back-end réel

### Partie 2 — Coach IA (Chatbot)

- [x] **Étape 0** — Découverte de l'API Mistral
- [x] **Étape 1** — Service backend (`/api/chat`)
- [x] **Étape 2** — Interface conversationnelle
- [x] **Étape 3** — Affinage du prompt (persona, garde-fous)
- [x] **Étape 4** — Intégration des données utilisateur dans le prompt
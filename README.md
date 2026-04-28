# TaskFlow

Application fullstack professionnelle de gestion de taches pour portfolio GitHub.

## Presentation du projet
TaskFlow est une Todo List avancee avec authentification JWT, API REST typee et dashboard de productivite.
Chaque utilisateur gere ses propres taches avec statuts, priorites, categories, dates limites, filtres et statistiques.

## Objectif du projet
- Montrer une architecture frontend/backend propre dans un meme repository.
- Demontrer des bonnes pratiques fullstack: auth, validation, ORM, TypeScript, separation des responsabilites.
- Livrer un projet realiste, rapide a presenter en entretien et facile a lancer.

## Fonctionnalites
### Authentification
- Inscription utilisateur
- Connexion utilisateur
- Deconnexion
- Route privee cote frontend
- Middleware d'authentification cote backend
- Mots de passe hashes avec bcrypt
- JWT requis sur les routes privees

### Gestion des taches
- Creer, modifier, supprimer une tache
- Changer le statut: TODO, IN_PROGRESS, DONE
- Marquer automatiquement complete selon le statut
- Definir une priorite: LOW, MEDIUM, HIGH
- Ajouter date limite, description, categorie
- Isolation des donnees par utilisateur (userId)

### Interface
- Pages Login, Register, Dashboard
- Cartes de taches propres et responsives
- Formulaire de creation/modification en modale
- Filtres: toutes, par statut, priorite haute
- Recherche par titre
- Tri par date limite
- Statistiques: total, terminees, en cours, en retard, progression

## Technologies utilisees
- Frontend: React, TypeScript, Vite, TailwindCSS, Axios, React Router
- Backend: Node.js, Express, TypeScript
- DB: PostgreSQL
- ORM: Prisma
- Auth: JWT + bcryptjs
- Validation: Zod

## Structure du repository
```txt
taskflow/
├── api/
│   └── [...path].ts
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── app.ts
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── server.ts
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── App.tsx
│   └── .env.example
├── screenshots/
└── README.md
```

## Installation backend
```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

## Installation frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Installation rapide (monorepo)
Depuis la racine du projet:
```bash
npm install
npm run dev
```

## Variables d'environnement
### backend/.env
```env
PORT=5000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taskflow_db?schema=public"
JWT_SECRET="replace_with_a_long_secure_secret"
JWT_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:5173"
```

### frontend/.env
```env
VITE_API_URL="http://localhost:5000/api"
```

### Vercel
Pour le deploiement Vercel, configure les variables backend dans le projet Vercel:
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CORS_ORIGIN` avec l'URL du site deployee

## Commandes utiles
Depuis la racine:
```bash
npm run dev              # Lance frontend + backend
npm run build            # Build frontend + backend
npm run prisma:generate  # Prisma client
npm run prisma:migrate   # Migrations
npm run prisma:seed      # Donnees de demo
```

Depuis backend:
```bash
npm run dev
npm run build
npm run start
```

Depuis frontend:
```bash
npm run dev
npm run build
```

## Deploiement Vercel
- Le frontend est build dans `frontend/dist`.
- Les routes API sont exposees via `api/[...path].ts`.
- La base URL du front utilise `/api` en production.
- Avant de deployer, configure une base PostgreSQL distante compatible Prisma.

## API REST
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/tasks
- POST /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id
- PATCH /api/tasks/:id/status

## Donnees de demonstration (seed)
Compte cree automatiquement:
- Email: demo@taskflow.dev
- Mot de passe: Demo1234!

## Captures d'ecran a ajouter
Ajoute tes captures dans le dossier screenshots/ puis reference-les ici:
- Login
- Register
- Dashboard
- Formulaire tache (modale)

## Ameliorations possibles
- Refresh token + httpOnly cookies
- Pagination sur les taches
- Tests unitaires/integration (Vitest, Supertest)
- CI GitHub Actions
- Mode sombre complet
- Drag and drop (kanban)

## Ce que ce projet demontre techniquement
- Architecture fullstack TypeScript avec separation frontend/backend
- API REST securisee avec JWT et middleware d'auth
- Modelisation relationnelle avec Prisma + PostgreSQL
- Validation des donnees et gestion des erreurs propre
- UI moderne responsive avec logique metier claire

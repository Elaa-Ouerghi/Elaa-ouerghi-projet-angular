# Creaty : marketplace d'artisanat tunisien

Creaty est une application web Angular connectée à une API REST (Node.js / Express) documentée avec Swagger UI, et déployée dans des conteneurs Docker. Elle permet de gérer un catalogue de produits artisanaux tunisiens (poterie, tapis, bijoux...), chaque produit étant rattaché à un artisan.

Projet individuel réalisé dans le cadre du module **Développement Angular**.

- **Auteure :** Elaa Ouerghi
- **Dépôt :** https://github.com/Elaa-Ouerghi/Elaa-ouerghi-projet-angular

---

## Sommaire

1. [Fonctionnalités](#fonctionnalités)
2. [Prérequis](#prérequis)
3. [Lancement avec Docker](#lancement-avec-docker)
4. [URL d'accès](#url-daccès)
5. [Documentation de l'API (Swagger UI)](#documentation-de-lapi-swagger-ui)
6. [Architecture du projet](#architecture-du-projet)
7. [Principes Angular mis en œuvre](#principes-angular-mis-en-œuvre)
8. [Docker](#docker)
9. [Tests](#tests)
10. [Lancement sans Docker (développement)](#lancement-sans-docker-développement)
11. [Organisation du travail (Git et GitHub)](#organisation-du-travail-git-et-github)
12. [Limites et évolutions prévues](#limites-et-évolutions-prévues)
13. [Sources et outils utilisés](#sources-et-outils-utilisés)

---

## Fonctionnalités

- Affichage du catalogue de produits sous forme de cartes
- Page de détail d'un produit
- Création, modification et suppression de produits depuis l'interface (formulaire réactif avec validation)
- API REST avec deux entités, **produits** et **artisans**, chacune avec un CRUD complet
- Relation produit - artisan gérée par la base de données (clé étrangère)
- Données conservées entre les redémarrages (SQLite dans un volume Docker)

---

## Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ou Docker Engine avec Docker Compose)
- Git

Aucune installation de Node.js ou d'Angular n'est nécessaire pour lancer le projet avec Docker.

---

## Lancement avec Docker

```bash
git clone https://github.com/Elaa-Ouerghi/Elaa-ouerghi-projet-angular
cd Elaa-ouerghi-projet-angular
docker compose up --build
```

> Le premier build peut prendre plusieurs minutes (téléchargement des images de base et compilation de l'application Angular). Les lancements suivants sont beaucoup plus rapides grâce au cache Docker.

Pour arrêter le projet :

```bash
docker compose down
```

Pour repartir d'une base vide (suppression du volume de données) :

```bash
docker compose down -v
```

### Variables d'environnement

Le fichier `.env.example` liste les variables disponibles. Il ne contient aucun secret. Pour modifier les ports, copier le fichier en `.env` :

```bash
cp .env.example .env
```

| Variable | Valeur par défaut | Rôle |
|---|---|---|
| `API_PORT` | `5000` | Port de l'API sur la machine hôte |
| `FRONTEND_PORT` | `4200` | Port de l'application Angular sur la machine hôte |

---

## URL d'accès

| Service | URL |
|---|---|
| Application Angular | http://localhost:4200 |
| Swagger UI (documentation de l'API) | http://localhost:5000/api-docs |
| API : liste des produits | http://localhost:5000/api/products |
| API : liste des artisans | http://localhost:5000/api/artisans |

---

## Documentation de l'API (Swagger UI)

L'API est documentée avec **OpenAPI 3.0** grâce à `swagger-jsdoc` (commentaires `@openapi` placés au-dessus de chaque route) et `swagger-ui-express`. Chaque endpoint est décrit avec ses paramètres, son corps de requête et ses codes de réponse.

![Capture de Swagger UI](docs/swagger.png)

### Endpoints

| Méthode | Route | Description | Codes de réponse |
|---|---|---|---|
| GET | `/api/products` | Liste tous les produits | 200 |
| POST | `/api/products` | Crée un produit | 201, 400 |
| GET | `/api/products/{id}` | Récupère un produit | 200, 404 |
| PUT | `/api/products/{id}` | Modifie un produit | 200, 400, 404 |
| DELETE | `/api/products/{id}` | Supprime un produit | 204, 404 |
| GET | `/api/artisans` | Liste tous les artisans | 200 |
| POST | `/api/artisans` | Crée un artisan | 201, 400 |
| GET | `/api/artisans/{id}` | Récupère un artisan | 200, 404 |
| PUT | `/api/artisans/{id}` | Modifie un artisan | 200, 404 |
| DELETE | `/api/artisans/{id}` | Supprime un artisan (et ses produits) | 204, 404 |

### Modèle de données

| Entité | Champs |
|---|---|
| **Artisan** | `id`, `name` (obligatoire), `city` (obligatoire), `bio` |
| **Produit** | `id`, `title` (obligatoire), `price` (obligatoire), `artisanId` (clé étrangère vers Artisan) |

Un artisan possède plusieurs produits. La suppression d'un artisan supprime ses produits (`ON DELETE CASCADE`). L'API refuse (code 400) un produit rattaché à un artisan inexistant.

---

## Architecture du projet

```
.
├── README.md
├── docker-compose.yml
├── .env.example
├── frontend/                    Application Angular
│   ├── Dockerfile               Build multi-étapes : Node puis Nginx
│   ├── nginx.conf               Configuration Nginx (routes Angular)
│   └── src/app/
│       ├── components/          Composants réutilisables (ProductCard)
│       ├── pages/               Pages routées (catalogue, détail, formulaire)
│       ├── services/            Accès à l'API et état de l'application
│       ├── models/              Interfaces TypeScript (Product, Artisan)
│       ├── pipes/               Pipe personnalisé (tnd)
│       └── validators/          Validateur personnalisé (positivePrice)
├── backend/                     API Node.js / Express
│   ├── Dockerfile
│   └── src/
│       ├── server.js            Point d'entrée
│       ├── swagger.js           Configuration Swagger / OpenAPI
│       ├── db.js                Connexion SQLite et création des tables
│       └── routes/              products.js, artisans.js
├── docs/                        Capture Swagger, maquettes, schémas
├── rapport/                     Rapport (PDF)
└── presentation/                Support de présentation
```

### Technologies

| Partie | Technologies |
|---|---|
| Frontend | Angular, TypeScript, SCSS |
| Backend | Node.js, Express, `better-sqlite3` |
| Base de données | SQLite (fichier stocké dans un volume Docker) |
| Documentation | Swagger UI (`swagger-jsdoc`, `swagger-ui-express`) |
| Déploiement | Docker, Docker Compose, Nginx |

---

## Principes Angular mis en œuvre

| Principe | Mise en œuvre | Fichiers |
|---|---|---|
| **Composants réutilisables** (`@Input` / `@Output`) | `ProductCard` reçoit un produit par `@Input` et notifie son parent d'un clic par `@Output` | `components/product-card/` |
| **Directives de flux de contrôle** | `@if` / `@else` pour les états vides et les erreurs, `@for` avec `track` pour répéter les cartes | `pages/catalogue/catalogue.html`, `pages/product-form/product-form.html` |
| **Pipe personnalisé** | `tnd` formate un prix (`45` devient `45,00 TND`) | `pipes/tnd-pipe.ts` |
| **Services et injection de dépendances** | `ProductService` contient l'accès à l'API et l'état ; les composants l'obtiennent avec `inject()` | `services/product.service.ts` |
| **Routage et paramètres de route** | Routes `/catalogue`, `/products/new`, `/products/:id`, `/products/:id/edit` ; le paramètre est lu avec `ActivatedRoute` | `app.routes.ts`, `pages/product-detail/` |
| **Formulaires réactifs** | `FormBuilder`, `Validators.required`, `Validators.minLength` | `pages/product-form/` |
| **Validateur personnalisé** | `positivePrice` refuse un prix inférieur ou égal à 0 | `validators/price.validator.ts` |
| **HttpClient (CRUD complet)** | `load`, `getById`, `create`, `update`, `delete` vers l'API REST | `services/product.service.ts` |
| **Gestion d'état (services et Signals)** | Le Signal `products` du service est mis à jour après chaque opération et lu par les composants avec `products()` | `services/product.service.ts` |
| **Tests unitaires** | Un service et un composant | `services/product.service.spec.ts`, `components/product-card/product-card.spec.ts` |

---

## Docker

Le projet entier se lance avec une seule commande : `docker compose up --build`.

| Fichier | Rôle |
|---|---|
| `backend/Dockerfile` | Image de l'API sur `node:22-slim`. Les outils de compilation (`python3`, `make`, `g++`) sont installés pour compiler `better-sqlite3` |
| `frontend/Dockerfile` | **Build multi-étapes** : étape 1 (Node) compile l'application Angular, étape 2 (Nginx) ne contient que les fichiers compilés |
| `frontend/nginx.conf` | Redirige toutes les routes vers `index.html`, pour que les URL Angular fonctionnent lors d'un rechargement de page |
| `docker-compose.yml` | Orchestre les services `backend` et `frontend`, et le volume de données `creaty-data` |
| `backend/.dockerignore`, `frontend/.dockerignore` | Excluent `node_modules`, `dist` et les fichiers inutiles du contexte de build |
| `.env.example` | Variables d'environnement (aucun secret) |

La base SQLite est stockée dans le volume Docker `creaty-data` : les données survivent à l'arrêt des conteneurs, et sont supprimées seulement avec `docker compose down -v`.

---

## Tests

Les tests unitaires couvrent un service et un composant.

```bash
cd frontend
npm install
ng test
```

| Test | Vérifie |
|---|---|
| `ProductService` | Le chargement des produits remplit le Signal ; la suppression retire le produit du Signal |
| `ProductCard` | Le titre et le prix formaté sont affichés ; le clic émet l'identifiant du produit |

---

## Lancement sans Docker (développement)

Prérequis : Node.js 22 ou plus récent, et Angular CLI (`npm install -g @angular/cli`).

**API :**

```bash
cd backend
npm install
npm run dev
```

**Application Angular (dans un second terminal) :**

```bash
cd frontend
npm install
ng serve
```

L'application est alors disponible sur http://localhost:4200 et l'API sur http://localhost:5000. Dans ce mode, la base SQLite est créée dans `backend/data/` (ignoré par Git).

---

## Organisation du travail (Git et GitHub)

- Dépôt hébergé dans l'organisation GitHub du cours, avec la nomenclature `nom-prenom-projet-angular`
- Une branche par fonctionnalité (`feature/...`), intégrée par Pull Request
- Commits réguliers avec des messages clairs
- Suivi du projet avec un tableau Kanban GitHub Projects (Backlog, À faire, En cours, En revue, Terminé), chaque tâche étant une Issue

---

## Limites et évolutions prévues

Ce projet a volontairement un périmètre restreint, afin de couvrir en profondeur les principes Angular demandés.

**Limites actuelles :**
- L'application ne propose que l'espace de gestion du catalogue (côté vendeur) ; il n'y a pas d'espace acheteur ni de panier
- Il n'y a pas d'authentification : toute personne ayant accès à l'application peut créer, modifier ou supprimer des produits
- Les artisans sont gérés via l'API (Swagger) ; l'interface les référence par leur identifiant dans le formulaire de produit
- Pas de gestion d'images pour les produits

**Évolutions envisagées pour le projet Creaty :**
- Authentification (JWT) avec **Guards** pour protéger les routes et **Interceptors** pour ajouter le token et centraliser la gestion des erreurs
- Espace acheteur : recherche, filtres, panier, commandes
- Pages dédiées aux artisans
- Images des produits
- Paiement en ligne et gestion de la livraison
- Migration de SQLite vers PostgreSQL

---

## Sources et outils utilisés

**Documentation consultée :**
- Documentation officielle d'Angular : https://angular.dev
- Documentation d'Express : https://expressjs.com
- Documentation de `swagger-jsdoc` et `swagger-ui-express`
- Documentation de Docker et Docker Compose : https://docs.docker.com
- Documentation de `better-sqlite3`

**Outils d'assistance :**
- Claude (Anthropic) a été utilisé comme assistant.
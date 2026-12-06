# Repair Shop API — DS2 Mini-Projet (NestJS + MySQL)

**Master ISIDS — 1ère année — Développement Backend — M. Nidhal Jelassi**

**Binôme :**
- Rana Ben Rhit
- Ayoub Assila

---

## 1. Présentation

Backend d'une société de réparation et de reconditionnement d'appareils électroniques.
L'API permet de gérer les comptes utilisateurs, le stock de pièces détachées, les appareils
entrants et les fiches d'intervention (réparations), avec authentification JWT et contrôle
d'accès par rôle.

## 2. Stack technique

| Couche | Technologie |
|---|---|
| Framework | NestJS + TypeScript |
| Base de données | MySQL (EasyPHP) + TypeORM |
| Authentification | JWT (`@nestjs/jwt`, `passport-jwt`) |
| Mots de passe | Hachage bcrypt |
| Autorisation | Guards (`JwtAuthGuard`, `RolesGuard`) + décorateur `@Roles()` |
| Validation | DTOs (`class-validator`, `class-transformer`) |
| Tests manuels | Bruno |

## 3. Rôles

| Rôle | Description |
|---|---|
| `SUPERADMIN` | Premier compte créé. Gère les admins (création, liste, modification, suppression). Possède aussi tous les droits d'un admin. |
| `ADMIN` | Manager : gère le stock de pièces, supprime les fiches appareils, crée les comptes techniciens. |
| `TECH` | Technicien : enregistre les appareils, crée les interventions et termine les réparations. |

## 4. Endpoints

| Méthode | Route | Accès | Description |
|---|---|---|---|
| POST | `/auth/register` | Public si base vide, sinon ADMIN / SUPERADMIN | Créer un compte |
| POST | `/auth/login` | Public | Connexion, renvoie un `access_token` |
| GET | `/users/profile` | ADMIN, SUPERADMIN | Infos de l'utilisateur connecté |
| GET | `/users/admins` | SUPERADMIN | Liste des admins |
| PATCH | `/users/:id` | SUPERADMIN | Modifier un admin |
| DELETE | `/users/:id` | SUPERADMIN | Supprimer un admin |
| GET | `/parts` | Tout utilisateur connecté | Consulter le stock |
| POST | `/parts` | ADMIN, SUPERADMIN | Créer une pièce |
| PATCH | `/parts/:id` | ADMIN, SUPERADMIN | Modifier le stock ou le prix |
| DELETE | `/parts/:id` | ADMIN, SUPERADMIN | Supprimer une pièce |
| POST | `/devices` | Tout utilisateur connecté | Enregistrer un appareil entrant |
| GET | `/devices` | Tout utilisateur connecté | Lister les appareils |
| GET | `/devices/:id` | Tout utilisateur connecté | Détail d'un appareil *(ajout)* |
| PATCH | `/devices/:id/ready` | TECH | Terminer la réparation (REPAIRING → READY) et attribuer le grade *(ajout)* |
| DELETE | `/devices/:id` | ADMIN, SUPERADMIN | Supprimer une fiche appareil |
| POST | `/interventions` | TECH uniquement | Créer une intervention (transaction) |
| GET | `/interventions` | Tout utilisateur connecté | Lister les interventions *(ajout)* |
| GET | `/interventions/:id` | Tout utilisateur connecté | Détail d'une intervention *(ajout)* |

Les routes protégées attendent l'en-tête : `Authorization: Bearer <access_token>`.

## 5. Scénario de test (User Story adaptée)

| # | Action | Résultat attendu |
|---|---|---|
| 1 | Register sans token (base vide) | Compte `SUPERADMIN` |
| 2 | Login superadmin, puis register d'un admin (`"role": "ADMIN"`) avec son token | Compte `ADMIN` |
| 3 | Login admin, puis register d'un technicien avec le token admin | Compte `TECH` |
| 4 | Login technicien → token | `access_token` |
| 5 | Technicien : `POST /parts` « Écran OLED » | **403 Forbidden** |
| 6 | Admin : `POST /parts` « Écran OLED », stock 10 | Pièce créée |
| 7 | Technicien : `POST /devices` (iPhone cassé) | Appareil `PENDING` |
| 8 | Technicien : `POST /interventions` avec 1 « Écran OLED » | Intervention signée par le technicien (son id) |
| 9 | `GET /devices/:id` | iPhone en `REPAIRING` |
| 10 | Admin : `GET /parts` | Il reste **9** Écrans OLED |
| 11 | Technicien : intervention avec une quantité supérieure au stock | **400**, le stock reste à 9 (rollback) |
| 12 | Admin : `POST /interventions` | **403** (un manager ne crée pas d'intervention) |
| 13 | Technicien : `PATCH /devices/:id/ready` avec `{ "grade": "A" }` | iPhone en `READY`, grade `A` |
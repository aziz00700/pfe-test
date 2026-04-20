# PFE SysteoDigitale - Micro-Frontends dengan Angular & Spring Boot

Projet de gestion des Tiers et Contacts utilisant une architecture **Micro-Frontends** (Module Federation) et un backend **Spring Boot**.

## 🚀 Architecture du Projet

Le projet est divisé en deux parties principales :
1. **Backend** : Un microservice Spring Boot gérant la persistance des données.
2. **Frontend** : Une architecture de micro-frontends gérée par un Shell.

### Ports Utilisés
- **Backend API** : `http://localhost:8081`
- **Frontend Shell** : `http://localhost:4200`
- **Micro-Frontend Tiers** : `http://localhost:4201`
- **Micro-Frontend Contacts** : `http://localhost:4202`

---

## 🛠️ Installation et Lancement

### 1. Prérequis
- **Java 21**
- **Maven**
- **Node.js (v18+)**
- **Angular CLI** (`npm install -g @angular/cli`)

### 2. Démarrage du Backend
Allez dans le dossier du backend et lancez l'application :
```bash
cd backend-contact
mvn spring-boot:run
```
Le backend sera accessible sur `http://localhost:8081`.

### 3. Démarrage du Frontend
Allez dans le dossier frontend, installez les dépendances et lancez tous les modules :
```bash
cd frontend
npm install
npm run start:all
```
Cette commande lancera simultanément le Shell (4200) et les deux micro-frontends (4201 et 4202).

---

## 📂 Structure des Micro-Frontends

- **Shell (Hôte)** : L'interface principale qui charge dynamiquement les autres modules. Elle gère la navigation et les composants globaux (Toast, Dialogs).
- **Tiers (Distant)** : Module dédié à la gestion des entreprises et partenaires (CRUD complet).
- **Contacts (Distant)** : Module dédié à la gestion des personnes physiques associées aux Tiers.

## ✨ Fonctionnalités
- **CRUD Complet** (Création, Lecture, Mise à jour, Suppression).
- **Gestion des Relations** : Association des contacts à des tiers existants via un menu déroulant.
- **Design Premium** : Utilisation de PrimeNG 19 avec le thème Lara et la typographie Outfit.
- **Micro-Frontends** : Intégration transparente via Native Federation.

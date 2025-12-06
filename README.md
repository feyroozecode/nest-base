# 🚀 NestJS Base Boilerplate

Un boilerplate moderne NestJS avec MongoDB, authentification JWT et TypeScript pour démarrer rapidement vos projets d'API.

![NestJS](https://img.shields.io/badge/nestjs-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/docker-0db7ed?style=for-the-badge&logo=docker&logoColor=white)

## 🌟 Fonctionnalités

- ✅ **NestJS** - Framework Node.js progressif pour des applications côté serveur efficaces et fiables
- ✅ **TypeScript** - Support complet avec configuration optimisée
- ✅ **MongoDB** - Base de données NoSQL avec Mongoose ODM
- ✅ **Authentification JWT** - Système d'authentification sécurisé avec Passport
- ✅ **API CRUD** - Exemples complets avec gestion des utilisateurs et des tâches (todos)
- ✅ **Validation** - Validation des données avec class-validator
- ✅ **Sécurité** - Helmet, CORS, rate limiting, guards
- ✅ **Documentation** - Swagger/OpenAPI automatique
- ✅ **Logging** - Morgan pour les logs HTTP
- ✅ **Structure modulaire** - Architecture claire et maintenable
- ✅ **Variables d'environnement** - Configuration flexible avec dotenv
- ✅ **Gestion d'erreurs** - Gestionnaire d'erreurs global avec filtres
- ✅ **Pagination** - Support de la pagination pour les listes
- ✅ **Recherche et filtres** - Fonctionnalités de recherche avancées
- ✅ **Docker** - Configuration complète pour développement et production
- ✅ **Tests** - Structure prête pour les tests avec Jest

## 📋 Prérequis

- Node.js (version 18.0.0 ou supérieure)
- npm (version 8.0.0 ou supérieure)
- MongoDB (local ou cloud)
- Docker (optionnel)

## 🛠️ Installation

### 1. Cloner le projet

```bash
git clone https://github.com/feyroozecode/nest-base.git
cd nestjs-boilerplate
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Modifier le fichier `.env` avec vos propres valeurs :

```env
# Variables d'environnement de développement
NODE_ENV=development
PORT=3000

# Base de données MongoDB
MONGODB_URI=mongodb://localhost:27017/nestjs-boilerplate

# JWT Configuration
JWT_SECRET=votre-clé-secrète-très-sécurisée-changez-cette-valeur-en-production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10

# Application
APP_NAME=NestJS Boilerplate
APP_DESCRIPTION=Un boilerplate moderne NestJS avec MongoDB et authentification JWT
APP_VERSION=1.0.0

# Logs
LOG_LEVEL=debug
```

### 4. Démarrer MongoDB

```bash
# Si MongoDB est installé localement
mongod

# Ou utiliser Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Ou utiliser Docker Compose (recommandé)
docker-compose up -d mongo
```

## 🚦 Utilisation

### Développement

```bash
npm run start:dev
```

### Production

```bash
npm run build
npm run start:prod
```

### Avec Docker

```bash
# Développement avec hot reload
docker-compose up --build

# Production
docker-compose -f docker-compose.prod.yml up --build
```

### Scripts disponibles

```bash
npm run start:dev    # Démarrage en mode développement avec rechargement automatique
npm run start:debug  # Démarrage en mode debug
npm run build        # Compilation TypeScript
npm run start        # Démarrage en mode développement
npm run start:prod   # Démarrage en mode production
npm run lint         # Linting avec ESLint
npm run format       # Formatage avec Prettier
npm run test         # Tests unitaires
npm run test:watch   # Tests en mode watch
npm run test:cov     # Tests avec couverture
npm run test:e2e     # Tests end-to-end
npm run seed         # Seeding de la base de données
```

## 📚 Documentation API

Une fois l'application démarrée, la documentation Swagger est disponible à :
- **Développement** : http://localhost:3000/api/docs
- **Production** : Désactivée par défaut

### Endpoints principaux

#### 🔐 Authentification

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/auth/register` | Inscription d'un nouvel utilisateur |
| POST | `/api/v1/auth/login` | Connexion d'un utilisateur |
| GET | `/api/v1/auth/profile` | Récupérer le profil utilisateur |
| PUT | `/api/v1/auth/profile` | Mettre à jour le profil |

#### 👥 Utilisateurs (Admin uniquement)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/v1/users` | Liste des utilisateurs avec pagination |
| GET | `/api/v1/users/stats` | Statistiques des utilisateurs |
| GET | `/api/v1/users/:id` | Détails d'un utilisateur |
| POST | `/api/v1/users` | Créer un utilisateur |
| PATCH | `/api/v1/users/:id` | Mettre à jour un utilisateur |
| PATCH | `/api/v1/users/:id/toggle-active` | Activer/Désactiver un utilisateur |
| DELETE | `/api/v1/users/:id` | Supprimer un utilisateur |

#### ✅ Tâches (Todos)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/v1/todos` | Liste des tâches avec filtres |
| GET | `/api/v1/todos/stats` | Statistiques des tâches |
| GET | `/api/v1/todos/recent` | Activité récente |
| GET | `/api/v1/todos/search` | Recherche de tâches |
| GET | `/api/v1/todos/:id` | Détails d'une tâche |
| POST | `/api/v1/todos` | Créer une tâche |
| PATCH | `/api/v1/todos/:id` | Mettre à jour une tâche |
| PATCH | `/api/v1/todos/:id/toggle` | Basculer le statut |
| POST | `/api/v1/todos/bulk/update` | Mise à jour en lot |
| DELETE | `/api/v1/todos/bulk` | Suppression en lot |
| DELETE | `/api/v1/todos/:id` | Supprimer une tâche |

### Exemples d'utilisation

#### Inscription

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### Connexion

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!"
  }'
```

#### Créer une tâche

```bash
curl -X POST http://localhost:3000/api/v1/todos \
  -H "Authorization: Bearer <your-jwt-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Ma nouvelle tâche",
    "description": "Description de la tâche",
    "priority": "high",
    "dueDate": "2024-12-31T23:59:59.000Z",
    "tags": ["travail", "important"]
  }'
```

## 🏗️ Structure du projet

```
nestjs-boilerplate/
├── src/
│   ├── config/                     # Configuration de l'application
│   ├── database/                   # Configuration et schémas de base de données
│   │   ├── schemas/               # Schémas Mongoose
│   │   └── seeders/               # Scripts de seeding
│   ├── modules/                    # Modules fonctionnels
│   │   ├── auth/                  # Module d'authentification
│   │   │   ├── dto/               # DTOs d'authentification
│   │   │   ├── interfaces/        # Interfaces JWT
│   │   │   └── strategies/        # Stratégies Passport
│   │   ├── users/                 # Module utilisateurs
│   │   │   └── dto/               # DTOs utilisateurs
│   │   └── todos/                 # Module tâches
│   │       └── dto/               # DTOs tâches
│   ├── shared/                     # Ressources partagées
│   │   ├── decorators/            # Décorateurs personnalisés
│   │   ├── dto/                   # DTOs partagés
│   │   ├── filters/               # Filtres d'exception
│   │   ├── guards/                # Guards d'authentification
│   │   ├── interceptors/          # Intercepteurs
│   │   ├── pipes/                 # Pipes de validation
│   │   └── utils/                 # Utilitaires
│   ├── app.controller.ts          # Contrôleur principal
│   ├── app.module.ts              # Module principal
│   ├── app.service.ts             # Service principal
│   └── main.ts                    # Point d'entrée
├── test/                          # Tests
├── docker/                        # Configuration Docker
├── .env.example                   # Exemple de variables d'environnement
├── docker-compose.yml             # Configuration Docker Compose
├── Dockerfile                     # Configuration Docker
├── nest-cli.json                  # Configuration NestJS CLI
├── package.json                   # Dépendances et scripts
├── tsconfig.json                  # Configuration TypeScript
└── README.md                      # Documentation
```

## 🔒 Sécurité

Ce boilerplate inclut plusieurs mesures de sécurité :

- **Helmet** - Protection contre les vulnérabilités web communes
- **CORS** - Configuration des origines autorisées
- **Rate Limiting** - Limitation du nombre de requêtes par IP avec `@nestjs/throttler`
- **JWT** - Tokens sécurisés pour l'authentification
- **Validation** - Validation stricte des données d'entrée avec `class-validator`
- **Hachage des mots de passe** - Utilisation de bcrypt avec salt
- **Guards** - Protection des routes avec des guards personnalisés
- **Filtres d'exception** - Gestion sécurisée des erreurs

## 🧪 Tests

```bash
# Tests unitaires
npm run test

# Tests en mode watch
npm run test:watch

# Tests avec couverture
npm run test:cov

# Tests end-to-end
npm run test:e2e
```

Les tests ne sont pas encore implémentés dans ce boilerplate. Structure recommandée :

- **Jest** pour les tests unitaires
- **Supertest** pour les tests d'intégration
- **MongoDB Memory Server** pour les tests de base de données

## 🚀 Déploiement

### Variables d'environnement de production

Assurez-vous de définir ces variables en production :

```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://votre-serveur-mongo/votre-db
JWT_SECRET=une-clé-très-sécurisée-et-longue-minimum-32-caractères
CORS_ORIGIN=https://votre-frontend.com
```

### Docker

```bash
# Construction de l'image
docker build -t nestjs-boilerplate .

# Démarrage du conteneur
docker run -p 3000:3000 nestjs-boilerplate
```

### Docker Compose (Production)

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🔄 Seeding des données

Pour peupler la base de données avec des données de test :

```bash
npm run seed
```

Le script de seeding crée :
- Un utilisateur admin (admin@example.com / Admin123!)
- Deux utilisateurs de test
- Quelques tâches d'exemple

## 🛠️ Personnalisation

### Ajouter un nouveau module

```bash
# Générer un nouveau module avec NestJS CLI
nest generate module nom-module
nest generate controller nom-module
nest generate service nom-module
```

### Ajouter une nouvelle entité

1. Créer le schéma dans `src/database/schemas/`
2. Créer les DTOs dans `src/modules/nom-module/dto/`
3. Implémenter le service avec CRUD
4. Créer le contrôleur avec les endpoints
5. Ajouter la validation et la documentation

## 📝 Bonnes pratiques

- **Validation** : Toujours valider les données d'entrée
- **Sécurité** : Utiliser des guards pour protéger les routes sensibles
- **Documentation** : Documenter tous les endpoints avec Swagger
- **Tests** : Écrire des tests pour chaque fonctionnalité
- **Logs** : Utiliser le système de logging pour le debugging
- **Variables d'environnement** : Ne jamais commiter les secrets
- **Types** : Utiliser TypeScript strictement
- **Architecture** : Respecter la structure modulaire de NestJS

## 🤝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🆘 Support et FAQ

### Problèmes courants

#### MongoDB Connection Error
```bash
# Vérifier que MongoDB est en cours d'exécution
sudo service mongod start
```

#### Port déjà utilisé
```bash
# Changer le port dans le fichier .env
PORT=3001
```

#### JWT Secret Error
```bash
# Générer une nouvelle clé secrète
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Commandes utiles

```bash
# Voir les logs Docker
docker-compose logs -f

# Accéder au shell du conteneur
docker-compose exec app sh

# Nettoyer les volumes Docker
docker-compose down -v

# Redémarrer uniquement la base de données
docker-compose restart mongo
```

## 🔄 Roadmap

- [ ] Tests unitaires et d'intégration complets
- [ ] Upload de fichiers avec validation
- [ ] Système de notifications en temps réel (WebSockets)
- [ ] Cache avec Redis
- [ ] Envoi d'emails avec templates
- [ ] Système de logs avancé
- [ ] Monitoring et métriques
- [ ] CI/CD avec GitHub Actions
- [ ] Documentation détaillée des APIs
- [ ] Système de permissions granulaires

---

**Développé avec ❤️ en utilisant NestJS et TypeScript**

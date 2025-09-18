# 🚀 Guide de démarrage rapide

## Installation en 3 minutes

```bash
# 1. Cloner et installer
git clone <votre-repo> nestjs-project
cd nestjs-project
npm install

# 2. Configuration
cp .env.example .env
# Éditer le fichier .env avec vos paramètres

# 3. Démarrer avec Docker (recommandé)
docker-compose up -d

# Ou démarrer manuellement
npm run start:dev
```

## Premiers pas

1. **Documentation API** : http://localhost:3000/api/docs
2. **Santé de l'app** : http://localhost:3000/health
3. **MongoDB Admin** : http://localhost:8081 (admin:password)

## Comptes de test

Après avoir exécuté `npm run seed` :

- **Admin** : admin@example.com / Admin123!
- **User 1** : user1@example.com / User123!
- **User 2** : user2@example.com / User123!

## Commandes essentielles

```bash
npm run start:dev     # Développement avec hot reload
npm run build         # Build pour production
npm run test          # Tests
npm run seed          # Peupler la DB avec des données de test
npm run lint          # Vérifier le code
npm run format        # Formater le code
```

## Architecture rapide

```
src/
├── modules/
│   ├── auth/         # 🔐 Authentification JWT
│   ├── users/        # 👥 Gestion utilisateurs
│   └── todos/        # ✅ Gestion des tâches
├── shared/           # 🔧 Utilitaires partagés
└── database/         # 🗄️ Schémas et seeders
```

**🎉 Votre API est prête ! Consultez le README.md pour plus de détails.**
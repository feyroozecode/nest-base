# Construction multi-stage pour optimiser la taille de l'image
FROM node:18-alpine AS development

# Créer le répertoire de travail
WORKDIR /usr/src/app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm ci

# Copier le code source
COPY . .

# Construire l'application
RUN npm run build

# Image de production
FROM node:18-alpine AS production

# Installer dumb-init pour gérer les signaux
RUN apk add --no-cache dumb-init

# Créer un utilisateur non-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nestjs -u 1001

# Créer le répertoire de travail
WORKDIR /usr/src/app

# Changer le propriétaire du répertoire
RUN chown nestjs:nodejs /usr/src/app

# Passer à l'utilisateur non-root
USER nestjs

# Copier les fichiers de dépendances
COPY --chown=nestjs:nodejs package*.json ./

# Installer uniquement les dépendances de production
RUN npm ci --only=production && npm cache clean --force

# Copier le code compilé depuis l'étape de développement
COPY --chown=nestjs:nodejs --from=development /usr/src/app/dist ./dist

# Exposer le port
EXPOSE 3000

# Définir les variables d'environnement de production
ENV NODE_ENV=production

# Utiliser dumb-init pour gérer les signaux
ENTRYPOINT ["dumb-init", "--"]

# Démarrer l'application
CMD ["node", "dist/main.js"]
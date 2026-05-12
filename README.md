# TP3 Docker Multi-Services Application

## Description
Ce projet consiste à créer une application web complète multi-services avec Docker Compose.

L’application comprend :

- Un client React avec Vite
- Une API Node.js avec Express
- Une base de données MongoDB
- Un reverse proxy Nginx
- Un environnement de développement
- Un environnement de production optimisé

Le projet permet de gérer une liste d’éléments (ajout dynamique via interface web).

---

## Technologies utilisées

- Docker
- Docker Compose
- React + Vite
- Node.js
- Express
- MongoDB
- Nginx
- JavaScript

---

## Structure du projet

```bash
TP3-Jeremy/
│
├── api/
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│
├── client/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── Dockerfile.prod
│
├── nginx/
│   ├── nginx.conf
│   ├── nginx.prod.conf
│
├── docker-compose.yml
├── docker-compose.prod.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## Fonctionnalités

### Développement
- Client React accessible via navigateur
- API Express connectée à MongoDB
- Reverse proxy Nginx
- Hot reload pour développement
- Volumes Docker configurés

### Production
- Build optimisé React
- Reverse proxy Nginx
- Communication entre services Docker
- Déploiement complet via Docker Compose

---

## Installation

### Cloner le projet

```bash
git clone https://github.com/jayjamesnoivo/TP3-Projet-etude-sur-le-milieu-de-travail.git
cd TP3-Projet-etude-sur-le-milieu-de-travail
```

---

## Lancer en développement

```bash
docker compose up --build
```

Application :

- Frontend : http://localhost
- API : http://localhost/api/health

---

## Lancer en production

```bash
docker compose -f docker-compose.prod.yml up --build
```

Application :

- Frontend : http://localhost
- API : http://localhost/api/health

---

## Commandes utiles

Arrêter les conteneurs :

```bash
docker compose down
```

Production :

```bash
docker compose -f docker-compose.prod.yml down
```

Reconstruire :

```bash
docker compose up --build
```

Voir les conteneurs :

```bash
docker ps
```

---

## Auteur

Jeremy-James Noivo

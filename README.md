# 🗺️ PeMS Traffic Stations — Node.js + MongoDB + Leaflet + Docker

## Stack

| Couche    | Technologie                      |
|-----------|----------------------------------|
| Backend   | **Node.js 20** · Express 4 · Mongoose 8 · csv-parse |
| Base de données | **MongoDB 7** (via Docker) |
| Frontend  | **Leaflet.js** · HTML/CSS/JS vanilla · Nginx |
| Infra     | **Docker Compose** (3 services)  |

## Architecture

```
Browser :8080
    │  Leaflet map
    │  fetch() → REST JSON
    ▼
Node.js :5000   (Express + Mongoose)
    │  findOne / find / distinct / aggregate
    ▼
MongoDB :27017
    └─ traffic_db.stations  (228 documents)
```

## Démarrage

```bash
# Cloner / dézipper le projet
cd traffic-map

# Lancer (build + run)
docker compose up --build

# → http://localhost:8080
```

Au premier démarrage, le backend Node.js détecte que MongoDB est vide et insère les 228 stations depuis `stations.csv`.

## API REST

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/stations` | Toutes les stations |
| GET | `/api/stations?freeway=5` | Filtre par autoroute |
| GET | `/api/stations?direction=N` | Filtre par direction |
| GET | `/api/stations/:id` | Station par station_id |
| GET | `/api/stats` | Statistiques globales |
| GET | `/health` | Health check |

## Fonctionnalités UI

- Carte sombre **CartoDB Dark Matter**
- **Filtres** par autoroute (pills colorées) et direction
- **Légende** avec barres proportionnelles
- **Loader animé** pendant la récupération MongoDB
- **Panneau latéral** de détail station
- **Badge** en temps réel du nombre de markers affichés

## Structure

```
traffic-map/
├── docker-compose.yml
├── frontend/
│   ├── Dockerfile
│   └── index.html
└── backend/
    ├── Dockerfile
    ├── package.json
    ├── server.js
    ├── stations.csv
    ├── models/
    │   └── Station.js
    ├── routes/
    │   └── stations.js
    └── utils/
        └── seed.js
```

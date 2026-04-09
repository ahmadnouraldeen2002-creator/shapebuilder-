# ShapeBuilder

Application composee de:
- backend Spring Boot (racine du projet)
- frontend React + Vite (`shapebuilder-front`)

## Structure
- `Dockerfile`: image du backend
- `docker-compose.yml`: backend + MySQL + phpMyAdmin
- `shapebuilder-front/`: frontend React

## Prerequis
- Java 17 + Maven (sur la machine qui build le jar)
- Docker + Docker Compose
- Node.js 20+ + npm

## Local (dev rapide)
Backend:
```bash
mvn spring-boot:run
```
Swagger: `http://localhost:8080/swagger-ui/index.html`

Frontend:
```bash
cd shapebuilder-front
npm install
npm run dev
```
Frontend: `http://localhost:5173`

## Deploy universite (workflow valide)
Serveur cible: `uha40@10.6.251.26`

Ports utilises:
- Frontend Vite: `15174`
- API Spring Boot (Docker): `18090`
- MySQL (host): `13307`
- phpMyAdmin: `8082`

### 1) Sur ta machine locale: build + upload
```bash
cd /home/uha40/Documents/Shapebuilder
mvn clean package -DskipTests

cd /home/uha40/Documents
tar czf shapebuilder-deploy.tar.gz \
  --exclude='Shapebuilder/.git' \
  --exclude='Shapebuilder/.idea' \
  --exclude='Shapebuilder/shapebuilder-front/node_modules' \
  Shapebuilder

scp shapebuilder-deploy.tar.gz uha40@10.6.251.26:~/
```

### 2) Sur le serveur: extraction
```bash
ssh uha40@10.6.251.26
mkdir -p ~/Shapebuilder
cd ~/Shapebuilder
tar xzf ~/shapebuilder-deploy.tar.gz --strip-components=1
```

### 3) Sur le serveur: adapter ports + proxy
```bash
cd ~/Shapebuilder
sed -i 's/"3307:3306"/"13307:3306"/' docker-compose.yml
sed -i 's/"8081:8080"/"18090:8080"/' docker-compose.yml
sed -i 's#target: "http://localhost:8080"#target: "http://127.0.0.1:18090"#' shapebuilder-front/vite.config.js
```

### 4) Lancer backend + base
```bash
cd ~/Shapebuilder
docker compose down
docker compose up -d --build
docker compose ps
curl -i http://127.0.0.1:18090/constructions
```

### 5) Lancer frontend
```bash
cd ~/Shapebuilder/shapebuilder-front
npm ci
pkill -u "$USER" -f "vite.*15174" || true
nohup npm run dev -- --host 0.0.0.0 --port 15174 > ~/shapebuilder-front.log 2>&1 &
tail -n 30 ~/shapebuilder-front.log
curl -i http://127.0.0.1:15174/api/constructions
```

### 6) Liens d acces
- Frontend: `http://10.6.251.26:15174`
- API: `http://10.6.251.26:18090`
- Swagger: `http://10.6.251.26:18090/swagger-ui/index.html`
- phpMyAdmin: `http://10.6.251.26:8082`

phpMyAdmin:
- user: `root`
- password: `root`
- database: `shapebuilder_db`

## Commandes utiles (serveur)
Revoir les logs API:
```bash
cd ~/Shapebuilder
docker compose logs -f api
```

Relancer backend:
```bash
cd ~/Shapebuilder
docker compose restart api
```

Relancer frontend:
```bash
cd ~/Shapebuilder/shapebuilder-front
pkill -u "$USER" -f "vite.*15174" || true
nohup npm run dev -- --host 0.0.0.0 --port 15174 > ~/shapebuilder-front.log 2>&1 &
```

## Endpoints backend principaux
- `GET /formes`
- `GET /formes/{id}`
- `POST /formes`
- `PUT /formes/{id}`
- `DELETE /formes/{id}`
- `GET /constructions`
- `POST /constructions`
- `POST /constructions/{id}/formes`
- `GET /constructions/{id}/formes`
- `DELETE /constructions/{constructionId}/formes/{formeId}`
- `DELETE /constructions/{id}`
- `GET /parties`
- `POST /parties`

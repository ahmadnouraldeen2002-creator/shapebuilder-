# ShapeBuilder

Application composee de:
- backend Spring Boot (racine du projet)
- frontend React + Vite (`shapebuilder-front`)

## Structure
- `Dockerfile`: image du backend
- `docker-compose.yml`: backend + MySQL + phpMyAdmin
- `shapebuilder-front/`: frontend React

## Prerequis
- Java 17
- Maven
- Docker
- Docker Compose
- Node.js 20+ et npm

## Backend en local (mode dev Java)
```bash
mvn spring-boot:run
```
Backend: `http://localhost:8080`
Swagger: `http://localhost:8080/swagger-ui/index.html`

## Frontend en local
```bash
cd shapebuilder-front
npm install
npm run dev
```
Frontend: `http://localhost:5173`

Note proxy frontend:
- Le frontend appelle `/api`.
- Dans `shapebuilder-front/vite.config.js`, le proxy est configure vers `http://localhost:8080`.
- Si ton backend tourne sur un autre port (ex: Docker sur `8081`), adapte `target`.

## Backend avec Docker (local ou serveur)
Le `Dockerfile` utilise `target/*.jar`, donc il faut builder avant `docker compose up`.

```bash
mvn clean package -DskipTests
docker compose up -d --build
docker compose ps
docker compose logs -f api
```

Services exposes:
- API: `http://localhost:8081`
- Swagger: `http://localhost:8081/swagger-ui/index.html`
- phpMyAdmin: `http://localhost:8082`
- MySQL: `localhost:3307`

## Deploy complet sur serveur universite (`10.6.0.3`)

### 1) Sur ta machine locale (pack + upload)
Depuis `/home/uha40/Documents`:

```bash
cd /home/uha40/Documents
tar czf shapebuilder-deploy.tar.gz \
  --exclude='Shapebuilder/.git' \
  --exclude='Shapebuilder/.idea' \
  --exclude='Shapebuilder/shapebuilder-front/node_modules' \
  Shapebuilder
scp shapebuilder-deploy.tar.gz uha40@10.6.0.3:~/
```

### 2) Sur le serveur (backend + DB)
```bash
ssh uha40@10.6.0.3
mkdir -p ~/Shapebuilder
cd ~/Shapebuilder
tar xzf ~/shapebuilder-deploy.tar.gz --strip-components=1
mvn clean package -DskipTests
docker compose up -d --build
docker compose ps
docker compose logs -f api
```

### 3) Sur le serveur (frontend)
```bash
cd ~/Shapebuilder/shapebuilder-front
npm ci
```

Si le backend tourne en Docker sur `8081`, change le proxy frontend:
```bash
sed -i 's#target: "http://localhost:8080"#target: "http://localhost:8081"#' vite.config.js
```

Lancer le frontend en arriere-plan:
```bash
nohup npm run dev -- --host 0.0.0.0 --port 5173 > ~/shapebuilder-front.log 2>&1 &
```
Verifier les logs:
```bash
tail -f ~/shapebuilder-front.log
```

Si Node.js n'est pas installe sur le serveur:
```bash
sudo apt update
sudo apt install -y nodejs npm
```

## Acces depuis reseau universite
- Frontend: `http://10.6.0.3:5173`
- API: `http://10.6.0.3:8081`
- Swagger: `http://10.6.0.3:8081/swagger-ui/index.html`
- phpMyAdmin: `http://10.6.0.3:8082`

## Ouvrir les ports (si necessaire)
```bash
sudo ufw allow 5173/tcp
sudo ufw allow 8081/tcp
sudo ufw allow 8082/tcp
```

## Redemarrage apres reboot serveur
Containers Docker auto-restart:
```bash
docker update --restart unless-stopped shapebuilder-api shapebuilder-mysql shapebuilder-phpmyadmin
```

Le frontend lance avec `nohup` doit etre relance manuellement apres reboot.

## Commandes utiles
```bash
docker compose restart api
docker compose down
docker compose down -v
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

## Tests
```bash
mvn test
```

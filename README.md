# ShapeBuilder

Projet simple en Spring Boot pour gerer des formes (`formes`) et des constructions (`constructions`).

## Prerequis
- Java 17
- Maven
- Docker
- Docker Compose

## Build du projet (JAR)
Le `Dockerfile` utilise `target/*.jar`, donc il faut builder avant le deploy:

```bash
mvn clean package -DskipTests
```

## Lancer en local avec Docker
```bash
docker compose up -d --build
docker compose ps
docker compose logs -f api
```

Services exposes:
- API: `http://localhost:8081`
- Swagger: `http://localhost:8081/swagger-ui/index.html`
- phpMyAdmin: `http://localhost:8082`
- MySQL: `localhost:3307`

## Deploy sur le serveur universite (`10.6.0.3`)

### 1) Sur ta machine locale
```bash
cd /home/uha40/Documents/Shapebuilder
mvn clean package -DskipTests
scp -r /home/uha40/Documents/Shapebuilder uha40@10.6.0.3:~/
```

### 2) Sur le serveur
```bash
ssh uha40@10.6.0.3
cd ~/Shapebuilder
docker compose up -d --build
docker compose ps
docker compose logs -f api
```

### 3) Acces depuis le reseau universite
- API: `http://10.6.0.3:8081`
- Swagger: `http://10.6.0.3:8081/swagger-ui/index.html`
- phpMyAdmin: `http://10.6.0.3:8082`

### 4) Si les ports ne sont pas accessibles
```bash
sudo ufw allow 8081/tcp
sudo ufw allow 8082/tcp
```

### 5) Redemarrage automatique apres reboot serveur
```bash
docker update --restart unless-stopped shapebuilder-api shapebuilder-mysql shapebuilder-phpmyadmin
```

## Commandes utiles
```bash
docker compose restart api
docker compose down
docker compose down -v
```

## Endpoints principaux
- `GET /formes`
- `GET /formes/{id}`
- `POST /formes`
- `PUT /formes/{id}`
- `DELETE /formes/{id}`
- `GET /constructions`
- `POST /constructions`
- `POST /constructions/{id}/formes`
- `GET /constructions/{id}/formes`

## Tests
```bash
mvn test
```

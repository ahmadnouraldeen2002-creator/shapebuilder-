# ShapeBuilder

Projet simple en Spring Boot pour gerer des formes (`formes`) et des constructions (`constructions`).

## Prerequis
- Java 17
- Maven
- MySQL

## Base de donnees
1. Creer une base de donnees nommee `shapebuilder_db`.
2. Verifier les parametres dans `src/main/resources/application.properties`.

## Lancer le projet
```bash
mvn spring-boot:run
```

Application: `http://localhost:8080`

## Swagger
`http://localhost:8080/swagger-ui/index.html`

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

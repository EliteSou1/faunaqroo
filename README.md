# faunaqroo API (NestJS + Prisma + MySQL)

API para gestionar usuarios, catálogo de especies y avistamientos de fauna.


## |) Configuración de base de datos

Archivo `.env`:

DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/faunaqroo"

## 2) Instalación y ejecución

1. Instala dependencias:

npm install

2. Genera cliente Prisma:

npm run prisma:generate

3. Crea/aplica migración inicial:

npm run prisma:migrate

4. Inicia API en desarrollo:

npm run start:dev

## 3) Endpoints implementados

### USERS
- POST /users
- GET /users
- GET /users/:id
- PATCH /users/:id
- DELETE /users/:id

### SPECIES
- POST /species
- GET /species
- GET /species/:id

### SIGHTINGS
- POST /sightings
- GET /sightings
- GET /sightings/:id
- GET /sightings?speciesId=1

## 4) Ejemplos de requests JSON

### POST /users
{
  "email": "ana@example.com",
  "password": "Segura123"
}

### PATCH /users/1
{
  "email": "ana.nuevo@example.com"
}

### POST /species
{
  "commonName": "Jaguar",
  "scientificName": "Panthera onca",
  "group": "mamifero",
  "imageUrl": "https://example.com/jaguar.jpg"
}

### POST /sightings
{
  "quantity": 2,
  "latitude": 20.2114,
  "longitude": -87.4654,
  "observedAt": "2026-04-12T10:30:00.000Z",
  "status": "vivo",
  "notes": "Se observaron cerca del manglar",
  "photoPath": "/uploads/jaguar-001.jpg",
  "speciesId": 1
}

### GET /sightings?speciesId=1
No requiere body (usa query param).

## 5) Buenas prácticas aplicadas

- Validaciones con class-validator en DTOs
- Transformación y limpieza global de payload con ValidationPipe
- Separación por capas (Controller -> Service -> Prisma)
- Manejo básico de errores (`NotFoundException`, `ConflictException`, `BadRequestException`)
- Contraseñas de usuarios con hash (`bcryptjs`)
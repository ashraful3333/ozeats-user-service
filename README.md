# OzEats — User Service

Port: 3001  
Language: JavaScript (CommonJS)  
Framework: Express.js  
Data Store: In-memory Map  
Testing: Jest + Supertest  
Container: Docker  
CI: GitHub Actions

## Run locally
1. npm ci
2. npm run dev
Open http://localhost:3001

## Test
npm test

## Endpoints
POST /v1/users  
GET /v1/users/:id  
PUT /v1/users/:id  
GET /v1/users

## Docker
docker build -t ozeats-user-service .
docker run -p 3001:3001 ozeats-user-service
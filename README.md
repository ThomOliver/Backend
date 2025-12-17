# Backend Chat – NestJS + Socket.IO

Backend de um chat em tempo real desenvolvido com **NestJS**, **Socket.IO** e **TypeScript**. Suporta criação de salas, entrada em salas e envio de mensagens, além de upload/manipulação básica de imagens.

---

## Stack

- **Node.js** 20
- **NestJS**
- **Socket.IO**
- **TypeScript**
- **Docker / Docker Compose**

---

## Estrutura do Projeto

```
src/
 ├── chat/              # Módulo de chat (gateway, service, DTOs)
 ├── common/logger/     # Logger para WebSocket
 ├── app.module.ts
 └── main.ts
```

---

## Pré-requisitos

### Para rodar localmente

- Node.js **>= 20**
- npm **>= 9**

### Para rodar com Docker

- Docker
- Docker Compose

---

## Rodando o projeto localmente

### 1. Instale as dependências

```bash
npm install
```

### 2. Rodar em modo desenvolvimento

```bash
npm run start:dev
```

O servidor estará disponível em:

```
http://localhost:3000
```

### 3. Rodar em modo produção (local)

```bash
npm run build
npm run start:prod
```

---

## Rodando com Docker

### Dockerfile

O projeto já possui um **Dockerfile** configurado:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
```

---

### 1. Build da imagem

```bash
docker build -t chat-backend .
```

### 2. Rodar o container

```bash
docker run -p 3000:3000 chat-backend
```

A aplicação ficará disponível em:

```
http://localhost:3000
```

---

## Rodando com Docker Compose

Caso prefira utilizar **docker-compose**:

```bash
docker-compose up --build
```

Para rodar em segundo plano:

```bash
docker-compose up -d --build
```

Para parar:

```bash
docker-compose down
```

---

## WebSocket – Eventos principais

### Conexão

O cliente deve se conectar via Socket.IO.

### Eventos esperados

- `create-room`
- `join-room`
- `send-message`

Os DTOs desses eventos estão em:

```
src/chat/dto
```

---

## Testes

```bash
npm run test
```

---

## Scripts principais

```json
"scripts": {
  "start": "nest start",
  "start:dev": "nest start --watch",
  "build": "nest build",
  "start:prod": "node dist/main.js",
  "test": "jest"
}
```

---

## Autor

**Thomas Oliveira**

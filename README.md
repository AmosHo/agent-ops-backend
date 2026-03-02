# Agent Ops Backend

This is a senior-level demonstration of an AI Agent Management Backend built with **Node.js**, **Fastify**, and **TypeScript**.

## 🚀 Features

- **High-Performance Architecture**: Built with Fastify for low overhead and high throughput.
- **Type-Safe API**: Integrated with **Zod** for runtime schema validation and TypeScript for compile-time safety.
- **Auto-Generated Documentation**: Real-time OpenAPI (Swagger) documentation available at `/docs`.
- **Cloud-Ready**: 
  - Dockerized with **Multi-stage builds** to minimize image size.
  - Production-ready configurations for deployment on **AWS App Runner** or **EC2**.
  - Health check endpoint for container orchestration.

## 🛠 Tech Stack

- **Runtime**: Node.js v20+
- **Framework**: Fastify
- **Language**: TypeScript
- **Validation**: Zod
- **Documentation**: Swagger UI
- **DevOps**: Docker, GitHub Actions

## 📦 Getting Started

### Local Development
```bash
npm install
npm run dev
```
Server runs at `http://localhost:3000`

### Docker
```bash
docker build -t agent-ops-backend .
docker run -p 3000:3000 agent-ops-backend
```

## ☁️ AWS Deployment (Recommended)

1. **AWS App Runner**: Connect this GitHub repo to AWS App Runner. It will detect the `Dockerfile` and deploy automatically.
2. **AWS EC2/Lightsail**: Use the provided `Dockerfile` to build and run the container manually or via CI/CD.

## 📝 Design Decisions

- **Fastify over Express**: Chosen for its superior performance and built-in support for JSON schema validation.
- **Zod integration**: Ensures that the data entering the system is always valid, reducing runtime errors.
- **Multi-stage Dockerfile**: Separates build dependencies from the production image, ensuring a smaller attack surface and faster deployments.
# agent-ops-backend

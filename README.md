# Boilerplate Code Generator (Full-Stack)

This repository contains a **Boilerplate Code Generator**:

    - **Backend**: Node.js + TypeScript + Express, Zod validation, Vitest tests
    - **Frontend**: React + Vite + TypeScript + Tailwind + Vitest
    - **Dockerized**: Dockerfiles for frontend/backend and `docker-compose.yml`

## Quick start (dev)

1. Start backend:
    ```bash
    cd backend
    npm install
    npm run dev
     
2. Start frontend:
    ```bash
    cd frontend
    npm install
    npm run dev

3. Use the web UI at http://localhost:5173 to generate scaffolds.
    ```bash
    docker-compose up --build
    frontend: http://localhost:3000 (nginx)
    backend: http://localhost:4100

4. Tests
    ```bash
    backend: cd backend && npm test
    frontend: cd frontend && npm test
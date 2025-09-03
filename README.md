# AI Monster Game (Minimal Starter)

This repository contains a minimal scaffold for an AI-driven multiplayer monster-battler:
- `server/` - WebSocket server (ws) for matchmaking, chat, and naive battle relays.
- `client/` - Next.js app that connects to the WebSocket server.
- `ai/` - Small Hugging Face proxy service that uses `PRIMARY_HF_KEY` or `FALLBACK_HF_KEY`.

IMPORTANT NOTES:
- This is a scaffold to get you started. Production requires hardening, authentication, persistence (database), and a robust authoritative battle engine.
- Vercel is great for hosting the client (Next.js). Running a persistent WebSocket server (the `server/` folder) requires a Node host that supports long-running processes (Fly.io, Railway, Render, etc.).
- The `ai/` service is a simple proxy to Hugging Face Inference API. Keep your keys secret and rotate them if leaked.

## Quickstart (local)

1. Install dependencies:
   - For server:
     ```
     cd server
     npm install
     npm run start
     ```
   - For ai:
     ```
     cd ../ai
     npm install
     PRIMARY_HF_KEY=your_hf_key npm start
     ```
   - For client:
     ```
     cd ../client
     npm install
     NEXT_PUBLIC_WS_URL=ws://localhost:4000 npm run dev
     ```

2. Open http://localhost:3000 and the client will connect to the server.

## Environment variables
- `NEXT_PUBLIC_WS_URL` - WebSocket URL for the server (client).
- `PRIMARY_HF_KEY` - Primary Hugging Face API key for AI service.
- `FALLBACK_HF_KEY` - Secondary HF key as fallback.
- `PORT` - port for server/ai services (optional).

## Deployment hints
- Host `client/` on Vercel.
- Host `server/` and `ai/` on Railway, Render, Fly.io, or any Node-compatible host.
- Configure secure environment variables on your hosting provider.

## What I provide
- A runnable local scaffold that demonstrates multiplayer sockets, simple AI proxy, and a Next.js client.
- This is intentionally minimal but structured so you can extend: add Prisma/Postgres for persistence, Colyseus for authoritative rooms, secure auth, and a deterministic battle engine.

Good luck — tell me which piece you want expanded next (battle engine, creature generator, matchmaking, UI polish, or full deployment scripts).

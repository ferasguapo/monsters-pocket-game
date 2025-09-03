// Minimal authoritative WebSocket server for matchmaking and battle instances.
// NOTE: This is a simple implementation using 'ws'. For production, use Colyseus or a more robust framework.
import express from "express";
import http from "http";
import { WebSocketServer } from "ws";
import cors from "cors";
import { v4 as uuid } from "uuid";

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// Simple in-memory state
const clients = new Map(); // id -> ws
const players = new Map(); // id -> {id, name}

function send(ws, obj) {
  ws.send(JSON.stringify(obj));
}

function broadcast(obj) {
  for (const ws of clients.values()) {
    send(ws, obj);
  }
}

wss.on('connection', (ws) => {
  const id = uuid();
  clients.set(id, ws);
  players.set(id, { id, name: "Guest-"+id.slice(0,4) });
  console.log("connect", id);
  send(ws, { t: "welcome", id });

  ws.on('message', (message) => {
    try {
      const d = JSON.parse(message.toString());
      if (d.t === 'join') {
        // announce join
        broadcast({ t: 'player_joined', player: players.get(id) });
      } else if (d.t === 'challenge') {
        // challenge another player id
        const target = d.target;
        const targetWs = clients.get(target);
        if (targetWs) {
          send(targetWs, { t: 'challenge_received', from: id });
        } else {
          send(ws, { t: 'error', message: 'target not found' });
        }
      } else if (d.t === 'battle_action') {
        // naive broadcast to both participants
        broadcast({ t: 'battle_update', payload: d.payload });
      } else if (d.t === 'chat') {
        broadcast({ t: 'chat', from: id, text: d.text });
      }
    } catch (e) {
      console.error("bad msg", e);
    }
  });

  ws.on('close', () => {
    clients.delete(id);
    players.delete(id);
    broadcast({ t: 'player_left', id });
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log("Server listening on", PORT));

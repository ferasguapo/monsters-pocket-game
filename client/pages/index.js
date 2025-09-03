import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const [log, setLog] = useState([]);
  const wsRef = useRef(null);
  const [id, setId] = useState(null);
  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000';
    const ws = new WebSocket(url);
    wsRef.current = ws;
    ws.onopen = () => setLog(l => [...l, 'connected']);
    ws.onmessage = (ev) => {
      try {
        const d = JSON.parse(ev.data);
        setLog(l => [...l, JSON.stringify(d)]);
        if (d.t === 'welcome') setId(d.id);
      } catch (e) {}
    };
    ws.onclose = () => setLog(l => [...l, 'disconnected']);
    return () => ws.close();
  }, []);

  const send = (obj) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj));
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Monster — Minimal Client</h1>
      <p>Server id: {id}</p>
      <div>
        <button onClick={() => send({ t: 'join' })}>Announce Join</button>
        <button onClick={() => send({ t: 'chat', text: 'hello from client' })}>Send Chat</button>
      </div>
      <div style={{ marginTop: 20 }}>
        <h3>Event Log</h3>
        <div style={{ maxHeight: 300, overflow: 'auto', background: '#111', color:'#fff', padding:10 }}>
          {log.map((l,i) => <div key={i} style={{ fontFamily: 'monospace' }}>{l}</div>)}
        </div>
      </div>
    </div>
  );
}

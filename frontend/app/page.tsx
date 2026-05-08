"use client";

import { useState } from "react";

export default function ScreenPage() {
  const [messages, setMessages] = useState<string[]>([]);
  const [score, setScore] = useState<number | null>(null);

  const startStream = async () => {
    setMessages([]);
    setScore(null);

    const res = await fetch("http://127.0.0.1:8000/api/stream-ai/");
    const reader = res.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) return;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (line.startsWith("data:")) {
          const data = JSON.parse(line.replace("data: ", ""));

          if (data.score) setScore(data.score);
          if (data.reason)
            setMessages((prev) => [...prev, data.reason]);
          if (data.step)
            setMessages((prev) => [...prev, data.step]);
        }
      }
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Streaming Screen</h1>

      <button onClick={startStream}>
        Start AI Screening
      </button>

      <h2>Score: {score ?? "..."}</h2>

      <ul>
        {messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}
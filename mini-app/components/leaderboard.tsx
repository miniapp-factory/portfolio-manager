"use client";

import { useState } from "react";

interface Entry {
  name: string;
  score: number;
}

export default function Leaderboard() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleAdd = () => {
    const parsedScore = parseInt(score, 10);
    if (!name.trim() || isNaN(parsedScore)) return;
    setEntries(prev => {
      const existing = prev.find(e => e.name === name.trim());
      if (existing) {
        return prev.map(e =>
          e.name === name.trim() ? { ...e, score: e.score + parsedScore } : e
        );
      } else {
        return [...prev, { name: name.trim(), score: parsedScore }];
      }
    });
    setName("");
    setScore("");
  };

  const sorted = [...entries].sort((a, b) => b.score - a.score);

  return (
    <section className="w-full max-w-2xl">
      <h2 className="text-xl font-semibold mb-4">Leaderboard</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="User name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border rounded px-2 py-1 flex-1"
        />
        <input
          type="number"
          placeholder="Score"
          value={score}
          onChange={e => setScore(e.target.value)}
          className="border rounded px-2 py-1 w-24"
        />
        <button
          onClick={handleAdd}
          className="bg-primary text-primary-foreground rounded px-4 py-1"
        >
          Add
        </button>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border px-2 py-1">Rank</th>
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Score</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((e, idx) => (
            <tr key={e.name}>
              <td className="border px-2 py-1">{idx + 1}</td>
              <td className="border px-2 py-1">{e.name}</td>
              <td className="border px-2 py-1">{e.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

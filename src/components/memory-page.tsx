"use client";
import Link from "next/link";
import { useState } from "react";
import { api, errorText } from "./api";
import { PageHeader } from "./page-header";

interface Fact { id: string; text: string; pinned: boolean }
interface Memory { facts: Fact[]; summary: string | null }

export function MemoryPage({ initial, on }: { initial: Memory; on: boolean }) {
  const [memory, setMemory] = useState(initial);
  const [editing, setEditing] = useState<{ id: string; text: string } | null>(null);
  const [error, setError] = useState("");

  async function change(method: "PATCH" | "DELETE", body: object) {
    setError("");
    try {
      await api("/api/memories", method, body);
      setMemory(await api<Memory>("/api/memories"));
      setEditing(null);
    } catch (e) {
      setError(errorText(e));
    }
  }

  return (
    <div className="page">
      <PageHeader title="What Jonna remembers" />
      <main>
        <p>Things you told her, in your words. Correct or delete anything. Health, religion, politics and sexuality are left out on purpose.</p>
        {error && <p role="alert" className="error">{error}</p>}
        {!on && <p className="ai-box">Memory is off. You can turn it on in <Link href="/settings">Settings</Link>.</p>}
        {on && memory.facts.length === 0 && <p className="ai-box">Nothing yet. She notes things down after a chat has been quiet for a while.</p>}
        <ul className="facts">
          {memory.facts.map((f) => (
            <li key={f.id}>
              {editing?.id === f.id ? (
                <form onSubmit={(e) => { e.preventDefault(); void change("PATCH", editing); }}>
                  <input aria-label="Correct this memory" value={editing.text} maxLength={140} autoFocus required onChange={(e) => setEditing({ id: f.id, text: e.target.value })} />
                  <div className="actions">
                    <button>Save</button>
                    <button type="button" onClick={() => setEditing(null)}>Cancel</button>
                  </div>
                </form>
              ) : (
                <>
                  <p>{f.text}{f.pinned && <span className="badge dark">kept</span>}</p>
                  <div className="actions">
                    <button onClick={() => setEditing({ id: f.id, text: f.text })}>Edit</button>
                    <button onClick={() => change("PATCH", { id: f.id, pinned: !f.pinned })}>{f.pinned ? "Don't keep" : "Always keep"}</button>
                    <button onClick={() => change("DELETE", { id: f.id })}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
        {memory.summary && <section><h2>Lately</h2><p>{memory.summary}</p></section>}
      </main>
    </div>
  );
}

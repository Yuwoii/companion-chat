"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, errorText } from "./api";
import { Avatar } from "./avatar";

export function Onboarding() {
  const router = useRouter();
  const [adult, setAdult] = useState(false);
  const [ai, setAi] = useState(false);
  const [country, setCountry] = useState("CH");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/start", "POST", { adult, aiNotice: ai, country, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });
      router.refresh();
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  }

  return (
    <main className="onboarding">
      <Avatar size={72} />
      <h1>Jonna fixes old things. Text her.</h1>
      <p className="lead">
        Lamps, tape decks, a toaster from 1974. She&apos;s 31, dry, usually busy with something, and curious about your day.
      </p>
      <p className="ai-box">
        <strong>Jonna is an AI character.</strong> She, her workshop and her friends are made up, and software writes her messages.
      </p>
      <form onSubmit={start}>
        <label className="check">
          <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} required />
          <span>I&apos;m 18 or older</span>
        </label>
        <label className="check">
          <input type="checkbox" checked={ai} onChange={(e) => setAi(e.target.checked)} required />
          <span>I understand I&apos;ll be chatting with an AI, not a person</span>
        </label>
        <label className="field">
          <span>Where are you?</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="CH">Switzerland</option>
            <option value="XX">Somewhere else</option>
          </select>
        </label>
        {error && <p role="alert" className="error">{error}</p>}
        <button className="primary" disabled={!adult || !ai || busy}>{busy ? "Starting…" : "Start chatting"}</button>
      </form>
      <details>
        <summary>What happens to my messages?</summary>
        <p>
          They are stored encrypted and deleted after 30 days, or sooner if you choose. Our server has to read them to answer, so this is
          not end-to-end encryption. You can download or delete everything in Settings. We don&apos;t put messages in logs or analytics.
        </p>
      </details>
    </main>
  );
}

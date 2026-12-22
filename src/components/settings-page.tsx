"use client";
import { useState } from "react";
import { api, errorText } from "./api";
import { HelpContacts } from "./help-contacts";
import { PageHeader } from "./page-header";

interface Settings { instant: boolean; memoryOn: boolean; retentionDays: number }

export function SettingsPage({ initial, help }: { initial: Settings; help: { label: string; value: string; href: string }[] }) {
  const [settings, setSettings] = useState(initial);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [forgetting, setForgetting] = useState(false);

  async function save(patch: Partial<Settings>) {
    const before = settings;
    setError("");
    setForgetting(false);
    setSettings({ ...settings, ...patch });
    try {
      await api("/api/settings", "PATCH", patch);
    } catch (e) {
      setSettings(before);
      setError(errorText(e));
    }
  }

  async function erase() {
    try {
      await api("/api/account", "DELETE");
      // A full load, so nothing of the old chat stays in this page's memory.
      window.location.replace("/");
    } catch (e) {
      setError(errorText(e));
    }
  }

  return (
    <div className="page">
      <PageHeader title="Settings and help" />
      <main>
        {error && <p role="alert" className="error">{error}</p>}
        <section>
          <h2>Chat</h2>
          <label className="switch">
            <span><strong>Answer right away</strong><small>Skips her schedule and typing pauses.</small></span>
            <input type="checkbox" role="switch" checked={settings.instant} onChange={(e) => save({ instant: e.target.checked })} />
          </label>
          <label className="switch">
            <span><strong>Memory</strong><small>Lets her remember what you tell her.</small></span>
            <input
              type="checkbox" role="switch" checked={settings.memoryOn}
              onChange={(e) => (e.target.checked ? save({ memoryOn: true }) : setForgetting(true))}
            />
          </label>
          {forgetting && (
            <div className="confirm">
              <p>Turning memory off deletes everything she remembers now.</p>
              <button className="danger" onClick={() => save({ memoryOn: false })}>Turn off and forget</button>
              <button className="secondary" onClick={() => setForgetting(false)}>Keep memory on</button>
            </div>
          )}
          <label className="field">
            <span>Delete messages after</span>
            <select value={settings.retentionDays} onChange={(e) => save({ retentionDays: Number(e.target.value) })}>
              <option value={7}>7 days</option>
              <option value={30}>30 days</option>
              <option value={90}>90 days</option>
            </select>
          </label>
        </section>
        <section>
          <h2>If you need a person</h2>
          <p>Jonna is an AI and can&apos;t help in an emergency. These people can.</p>
          <HelpContacts contacts={help} />
        </section>
        <section>
          <h2>Your data</h2>
          <a className="secondary" href="/api/export" download>Download everything</a>
          {confirming ? (
            <div className="confirm">
              <p>This deletes your messages, memories and settings now. It can&apos;t be undone.</p>
              <button className="danger" onClick={erase}>Delete it all</button>
              <button className="secondary" onClick={() => setConfirming(false)}>Cancel</button>
            </div>
          ) : (
            <button className="danger-text" onClick={() => setConfirming(true)}>Delete everything</button>
          )}
        </section>
      </main>
    </div>
  );
}

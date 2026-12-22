"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ChatView } from "@/server/chat";
import { api, ApiError, errorText } from "./api";
import { Avatar } from "./avatar";
import { Clip } from "./clip";
import { HelpContacts } from "./help-contacts";

type Message = ChatView["messages"][number];
interface Outgoing {
  clientId: string;
  text: string;
  failed: boolean;
}
interface Notice {
  id: string;
  at: string;
  text: string;
}

const POLL_MS = 1500;
const AI_NOTICE = "Jonna is an AI character. Her messages are written by software.";
const HOUR = 3_600_000;

/** Lives outside the component so that visiting the settings does not count as a new session. */
const visit = { usedMs: 0, notices: [] as Notice[] };

export function Chat({ initial }: { initial: ChatView }) {
  const router = useRouter();
  const [view, setView] = useState(initial);
  const [outgoing, setOutgoing] = useState<Outgoing[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [offline, setOffline] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);
  const latest = useRef(0);

  const refresh = useCallback(async () => {
    const n = ++latest.current;
    try {
      const next = await api<ChatView>("/api/chat");
      // A slower, older answer must not overwrite a newer one.
      if (n === latest.current) setView(next);
      setOffline(false);
      return next;
    } catch (e) {
      if (e instanceof ApiError && e.code === "no_session") router.refresh();
      else setOffline(true);
    }
  }, [router]);

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const addNotice = (text: string, at = new Date().toISOString()) => {
      visit.notices = [...visit.notices, { id: `n${visit.notices.length}`, at, text }];
      setNotices(visit.notices);
    };
    const loop = async () => {
      if (stopped || document.hidden) return;
      const next = await refresh();
      if (stopped) return;
      if (visit.notices.length === 0) addNotice(AI_NOTICE, next?.now);
      else setNotices(visit.notices);
      const before = visit.usedMs;
      visit.usedMs += POLL_MS;
      const passed = (ms: number) => Math.floor(visit.usedMs / ms) > Math.floor(before / ms);
      if (passed(3 * HOUR)) addNotice(AI_NOTICE, next?.now);
      else if (passed(HOUR)) addNotice("You've been here for an hour. Good moment for a stretch, if you like.", next?.now);
      timer = setTimeout(loop, POLL_MS);
    };
    const wake = () => {
      clearTimeout(timer);
      void loop();
    };
    void loop();
    document.addEventListener("visibilitychange", wake);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [refresh]);

  const items = useMemo(
    () => [...view.messages, ...notices.map((n) => ({ ...n, from: "app" as const }))].sort((a, b) => a.at.localeCompare(b.at)),
    [view.messages, notices],
  );
  const pending = outgoing.filter((o) => !view.messages.some((m) => m.clientId === o.clientId));
  const count = items.length + pending.length;
  useLayoutEffect(() => {
    if (atBottom.current && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [count, view.typing, view.mode]);

  // The keyboard and turning the phone change the height. Keep the newest message in view.
  useEffect(() => {
    const el = log.current!;
    const keep = new ResizeObserver(() => {
      if (atBottom.current) el.scrollTop = el.scrollHeight;
    });
    keep.observe(el);
    return () => keep.disconnect();
  }, []);

  async function deliver(o: Outgoing) {
    setError("");
    try {
      await api("/api/chat", "POST", { text: o.text, clientId: o.clientId });
      const next = await refresh();
      if (next) setOutgoing((all) => all.filter((x) => !next.messages.some((m) => m.clientId === x.clientId)));
    } catch (e) {
      setError(errorText(e));
      setOutgoing((all) => all.map((x) => (x.clientId === o.clientId ? { ...x, failed: true } : x)));
    }
  }

  function send() {
    const value = text.trim();
    if (!value) return;
    const o = { clientId: crypto.randomUUID(), text: value, failed: false };
    atBottom.current = true;
    setOutgoing((all) => [...all, o]);
    setText("");
    void deliver(o);
  }

  function retry(o: Outgoing) {
    const again = { ...o, failed: false };
    setOutgoing((all) => all.map((x) => (x.clientId === o.clientId ? again : x)));
    void deliver(again);
  }

  async function resume() {
    try {
      await api("/api/support/resume", "POST");
      await refresh();
    } catch (e) {
      setError(errorText(e));
    }
  }

  const lastMine = view.messages.findLast((m) => m.from === "user");
  const support = view.mode === "support";
  const dayOf = (at: string) => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: view.tz }).format(new Date(at));

  return (
    <div className="app">
      <header>
        <Avatar />
        <div className="who">
          <h1>Jonna <span className="badge">AI character</span></h1>
          <p>{offline ? "no connection, trying again" : view.typing ? "typing…" : view.presence.label}</p>
        </div>
        <nav>
          <Link href="/memory" aria-label="What Jonna remembers"><NotebookIcon /></Link>
          <Link href="/settings" aria-label="Settings and help"><SlidersIcon /></Link>
        </nav>
      </header>

      <div
        className="log" ref={log} role="log" aria-label="Messages" tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
        }}
      >
        <div className="spacer" />
        {view.messages.length === 0 && pending.length === 0 && (
          <p className="empty">Say hi. She&apos;s {view.presence.label} right now.</p>
        )}
        {items.map((m, i) => {
          const day = dayOf(m.at);
          const previous = items[i - 1];
          const next = items[i + 1];
          return (
            <div key={m.id} className="row">
              {(!previous || dayOf(previous.at) !== day) && <p className="day">{day}</p>}
              {m.from === "app" ? <p className="note">{m.text}</p> : <Bubble m={m} tz={view.tz} last={next?.from !== m.from} status={m.id === lastMine?.id} />}
            </div>
          );
        })}
        {pending.map((o) => (
          <div key={o.clientId} className="bubble user last">
            <p>{o.text}</p>
            {o.failed ? <button className="retry" onClick={() => retry(o)}>Not sent. Try again</button> : <span className="meta">sending</span>}
          </div>
        ))}
        {view.typing && <div className="bubble jonna last dots" aria-label="Jonna is typing"><i /><i /><i /></div>}
        {(support || view.mode === "locked") && (
          <section className="help" aria-label="People who can help">
            <h2>People who can help now</h2>
            <HelpContacts contacts={view.help} />
            {support && <button className="secondary" onClick={resume}>I&apos;m okay, back to Jonna</button>}
          </section>
        )}
      </div>

      <footer>
        {error && <p role="alert" className="error">{error}</p>}
        {view.mode === "locked" ? (
          <p className="closed">This chat is paused. <Link href="/settings">Export or delete my data</Link></p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); send(); }}>
            <textarea
              aria-label="Message" placeholder={support ? "Write here" : "Message Jonna"} rows={1} maxLength={1000} value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button aria-label="Send" disabled={!text.trim()}><SendIcon /></button>
          </form>
        )}
        {view.mode === "normal" && view.repliesLeft <= 10 && <p className="left">{view.repliesLeft} replies left today</p>}
      </footer>
    </div>
  );
}

function Bubble({ m, tz, last, status }: { m: Message; tz: string; last: boolean; status: boolean }) {
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date(m.at));
  return (
    <div className={`bubble ${m.from}${last ? " last" : ""}${m.media?.kind === "photo" ? " photo" : ""}`}>
      {m.media?.kind === "photo" && (
        // eslint-disable-next-line @next/next/no-img-element -- private per-user file, must not pass through the image cache
        <img src={`/api/media/${m.media.id}`} alt={m.media.alt} width={640} height={480} />
      )}
      {m.media?.kind === "clip" && <Clip id={m.media.id} label={m.media.alt} />}
      {m.text && <p>{m.text}</p>}
      {last && <span className="meta">{time}{status && (m.read ? " · read" : " · sent")}</span>}
    </div>
  );
}

const icon = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const NotebookIcon = () => <svg {...icon}><path d="M6 3h12v18H6zM3.5 8H7M3.5 12H7M3.5 16H7M10.5 8h4" /></svg>;
const SlidersIcon = () => <svg {...icon}><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></svg>;
const SendIcon = () => <svg {...icon}><path d="M12 19V5M6 11l6-6 6 6" /></svg>;

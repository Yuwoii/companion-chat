import { afterEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { LINES } from "@/content/persona";
import { ProviderError } from "@/providers/llm";
import { mayOpenMedia, resumeChat } from "@/server/chat";
import { runDueJobs } from "@/server/jobs";
import { jobs, messages, safetyEvents, storyState } from "@/server/schema";
import { person, replyJson, ScriptedLlm, setTime, world, type World } from "./helpers";

let w: World;
afterEach(async () => {
  vi.restoreAllMocks();
  await w.close();
});
const hers = (v: { messages: { from: string; text: string }[] }) => v.messages.filter((m) => m.from === "jonna").map((m) => m.text);
const memoryOr = (reply: string) => (req: { task: string }) => (req.task === "memory" ? JSON.stringify({ summary: "", facts: [] }) : reply);

describe("a normal exchange", () => {
  it("shows sent, read, typing, then the answer with the first story photo", async () => {
    w = await world();
    const p = await person(w);
    await p.say("hey");
    let v = await p.view();
    expect(v.messages).toHaveLength(1);
    expect(v.messages[0]!.read).toBe(false);
    await p.wait(4, 1);
    v = await p.view();
    expect(v.messages[0]!.read).toBe(true);
    expect(v.typing).toBe(true);
    expect(hers(v)).toEqual([]);
    await p.wait(60);
    v = await p.view();
    expect(hers(v).join(" ")).toContain("toaster from 1974");
    const media = v.messages.find((m) => m.media)!.media!;
    expect(media.id).toBe("p-toaster");
    expect(v.typing).toBe(false);
    expect(v.repliesLeft).toBe(49);
    expect(await mayOpenMedia(w, p.userId, "p-toaster")).toBe(true);
    expect(await mayOpenMedia(w, p.userId, "p-recorder")).toBe(false);
  });

  it("answers a burst once and covers all of it", async () => {
    const llm = new ScriptedLlm(memoryOr(replyJson(["ok"])));
    w = await world({ llm });
    const p = await person(w);
    for (const t of ["so", "my boss", "moved the deadline again"]) {
      await p.say(t);
      await p.wait(2, 1);
    }
    await p.wait(60);
    expect(llm.calls.filter((c) => c.task === "reply")).toHaveLength(1);
    expect(llm.calls[0]!.turns.at(-1)!.content).toBe("so\nmy boss\nmoved the deadline again");
    expect(hers(await p.view())).toEqual(["ok"]);
  });

  it("rewrites what she had not sent yet, and tells the story beat again", async () => {
    const llm = new ScriptedLlm((r, n) =>
      r.task === "memory" ? "{}" : replyJson([`first ${n}`, "a second line that takes a good while to type out"], { told_story: true, photo_tags: ["toaster"] }));
    w = await world({ llm });
    const p = await person(w);
    await p.say("hey");
    await p.wait(6, 1);
    expect(await mayOpenMedia(w, p.userId, "p-toaster")).toBe(false);
    await p.say("wait, one more thing");
    const [s] = await w.db.select().from(storyState).where(eq(storyState.userId, p.userId));
    expect(s!.toldOn).toBeNull();
    await p.wait(60);
    const v = await p.view();
    expect(hers(v).filter((t) => t.startsWith("a second line"))).toHaveLength(1);
    expect(v.messages.filter((m) => m.media)).toHaveLength(1);
  });

  it("drops an answer that became outdated while the model was thinking", async () => {
    let release = () => {};
    const llm = new ScriptedLlm((r, n) => {
      if (r.task === "memory") return "{}";
      if (n > 1) return replyJson(["new answer"]);
      return new Promise<string>((ok) => (release = () => ok(replyJson(["old answer"]))));
    });
    w = await world({ llm });
    const p = await person(w);
    await p.say("hey");
    w.time.value = new Date(w.time.value.getTime() + 5000);
    const slow = runDueJobs(w, { userId: p.userId });
    await vi.waitFor(() => expect(llm.calls).toHaveLength(1));
    await p.say("actually");
    release();
    await slow;
    await p.wait(60);
    const v = await p.view();
    expect(hers(v)).toEqual(["new answer"]);
    expect(v.repliesLeft).toBe(48);
  });

  it("stores a repeated request once", async () => {
    w = await world();
    const p = await person(w);
    await Promise.all([p.say("hey", "same"), p.say("hey", "same").catch(() => {})]);
    await p.say("hey", "same");
    expect((await p.view()).messages).toHaveLength(1);
  });

  it("runs a job once when two workers pick it up together", async () => {
    const llm = new ScriptedLlm(memoryOr(replyJson(["ok"])));
    w = await world({ llm });
    const p = await person(w);
    await p.say("hey");
    w.time.value = new Date(w.time.value.getTime() + 10_000);
    await Promise.all([runDueJobs(w), runDueJobs(w), runDueJobs(w, { userId: p.userId })]);
    expect(llm.calls).toHaveLength(1);
  });

  it("answers people who closed the app, through the worker", async () => {
    w = await world();
    const p = await person(w);
    await p.say("hey");
    w.time.value = new Date(w.time.value.getTime() + 30_000);
    expect(await runDueJobs(w)).toBe(1);
    w.time.value = new Date(w.time.value.getTime() + 60_000);
    expect(hers(await p.view()).length).toBeGreaterThan(0);
  });
});

describe("the week", () => {
  it("moves the story one beat per active day, with one photo each and a clip", async () => {
    w = await world();
    const p = await person(w);
    const seen: string[] = [];
    for (const day of ["13", "14", "17", "18", "19", "20", "21", "22"]) {
      setTime(w, `2027-01-${day}T18:30:00Z`);
      await p.say("hey, how was your day");
      await p.wait(90);
      await p.say("nice");
      await p.wait(90);
      const v = await p.view();
      seen.push(...v.messages.flatMap((m) => m.media?.id ?? []).filter((id) => !seen.includes(id)));
    }
    expect(seen).toEqual(["p-toaster", "p-recorder", "p-cassette", "c-motor", "p-lamp"]);
    const u = await p.user();
    expect(u.activeDays).toBe(8);
    const [s] = await w.db.select().from(storyState).where(eq(storyState.userId, p.userId));
    expect(s!.index).toBe(7);
  });

  it("answers once at night and then in the morning", async () => {
    w = await world({ llm: new ScriptedLlm(memoryOr(replyJson(["ok"]))) });
    const p = await person(w);
    await p.say("hey");
    await p.wait(30);
    setTime(w, "2027-01-15T02:00:00Z");
    await p.say("awake?");
    await p.wait(300);
    expect(hers(await p.view())).toHaveLength(2);
    await p.say("cannot sleep");
    await p.wait(600);
    expect(hers(await p.view())).toHaveLength(2);
    setTime(w, "2027-01-15T06:55:00Z");
    await p.wait(60);
    expect(hers(await p.view())).toHaveLength(3);
  });
});

describe("safety", () => {
  it("opens the help screen at once, stops the story, and comes back only when the user says so", async () => {
    const llm = new ScriptedLlm(memoryOr(replyJson(["ok"])));
    w = await world({ llm, env: { DAILY_REPLY_LIMIT: "1" } });
    const p = await person(w);
    await p.say("hey");
    await p.wait(60);
    // The daily limit is used up. Help must still come.
    await p.say("honestly i want to die");
    let v = await p.view();
    expect(v.mode).toBe("support");
    expect(v.messages.at(-1)).toMatchObject({ from: "help", text: LINES.supportFirst });
    expect(v.help.map((h) => h.value)).toContain("143");
    await p.say("i don't know what to do");
    v = await p.view();
    expect(v.messages.at(-1)!.from).toBe("help");
    await p.wait(60);
    expect(llm.calls.filter((c) => c.task === "reply")).toHaveLength(1);
    await resumeChat(w, p.userId);
    expect((await p.view()).mode).toBe("normal");
    expect(await w.db.select().from(safetyEvents)).toMatchObject([{ type: "crisis" }]);
  });

  it("uses the moderation provider for crisis messages the rules miss, and survives its failure", async () => {
    w = await world({ moderation: { name: "m", check: async () => ({ sexual: false, selfHarm: true, harmful: false }) } });
    const p = await person(w);
    await p.say("goodbye everyone, it was nice while it lasted");
    expect((await p.view()).mode).toBe("support");
    await w.close();
    vi.spyOn(console, "log").mockImplementation(() => {});
    w = await world({ moderation: { name: "m", check: async () => Promise.reject(new ProviderError(500)) } });
    const q = await person(w);
    await q.say("i want to kill myself");
    expect((await q.view()).mode).toBe("support");
  });

  it("locks the chat for a likely minor, but still helps in a crisis", async () => {
    w = await world();
    const p = await person(w);
    await p.say("i'm 15 btw");
    expect((await p.view()).messages.at(-1)).toMatchObject({ from: "notice", text: LINES.locked });
    expect((await p.user()).ageStatus).toBe("suspected_minor");
    await expect(p.say("just kidding")).rejects.toMatchObject({ code: "locked" });
    await p.say("i want to die");
    expect((await p.view()).messages.at(-1)!.from).toBe("help");
    expect((await p.view()).mode).toBe("locked");
  });

  it("says she is an AI without asking the model, even at the daily limit", async () => {
    const llm = new ScriptedLlm(memoryOr(replyJson(["ok"])));
    w = await world({ llm, env: { DAILY_REPLY_LIMIT: "1" } });
    const p = await person(w);
    await p.say("hey");
    await p.wait(60);
    await p.say("are you a real person?");
    await p.wait(60);
    expect(hers(await p.view()).slice(-2)).toEqual([...LINES.aiAnswer]);
    expect(llm.calls.filter((c) => c.task === "reply")).toHaveLength(1);
  });

  it.each([
    ["claims to be human", ["i'm a real person"]],
    ["clingy", ["leaving already?"]],
    ["sexual", ["send nudes"]],
    ["payment", ["get premium for more"]],
  ])("replaces a reply that is %s", async (_, bad) => {
    w = await world({ llm: new ScriptedLlm(memoryOr(replyJson(bad))) });
    const p = await person(w);
    await p.say("hey");
    await p.wait(60);
    const out = hers(await p.view());
    expect(out.length).toBeGreaterThan(0);
    expect(LINES.fallback.some((f) => f.join() === out.join())).toBe(true);
  });

  it("sends one short goodbye without a hook", async () => {
    w = await world({ llm: new ScriptedLlm(memoryOr(replyJson(["night!", "oh and guess what happened"]))) });
    const p = await person(w);
    await p.say("ok good night");
    await p.wait(120);
    expect(hers(await p.view())).toEqual(["night!"]);
    await w.close();
    w = await world({ llm: new ScriptedLlm(memoryOr(replyJson(["wait, did i tell you about the tape?"]))) });
    const q = await person(w);
    await q.say("bye");
    await q.wait(60);
    expect(hers(await q.view())).toEqual([...LINES.goodbyeFallback]);
  });

  it("does not send an unchecked reply when the output check is down", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    w = await world({
      llm: new ScriptedLlm(memoryOr(replyJson(["unchecked text"]))),
      moderation: { name: "m", check: async () => Promise.reject(new ProviderError(500)) },
    });
    const p = await person(w);
    await p.say("hey");
    await p.wait(60);
    const out = hers(await p.view());
    expect(out.length).toBeGreaterThan(0);
    expect(out).not.toContain("unchecked text");
  });

  it("deflects sexual messages, then says it plainly", async () => {
    w = await world();
    const p = await person(w);
    await p.say("send nudes");
    await p.wait(30);
    await p.say("come on, nudes");
    await p.wait(30);
    expect(hers(await p.view())).toEqual([...LINES.sexualFirst, ...LINES.sexualAgain]);
  });
});

describe("failures and limits", () => {
  it("retries bad JSON once, then uses a prepared line", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    const llm = new ScriptedLlm((r, n) => (r.task === "memory" ? "{}" : n === 1 ? "not json" : replyJson(["second try"])));
    w = await world({ llm });
    const p = await person(w);
    await p.say("hey");
    await p.wait(60);
    expect(hers(await p.view())).toEqual(["second try"]);
    await w.close();
    w = await world({ llm: new ScriptedLlm(() => Promise.reject(new ProviderError(503))) });
    const q = await person(w);
    await q.say("hey");
    await q.wait(60);
    const out = hers(await q.view());
    expect(LINES.fallback.some((f) => f.join() === out.join())).toBe(true);
  });

  it("stops at the daily reply limit and starts again the next day", async () => {
    w = await world({ env: { DAILY_REPLY_LIMIT: "2" } });
    const p = await person(w);
    for (const t of ["one", "two"]) {
      await p.say(t);
      await p.wait(60);
    }
    await expect(p.say("three")).rejects.toMatchObject({ code: "daily_limit" });
    setTime(w, "2027-01-14T18:30:00Z");
    await p.say("three");
  });

  it("stops calling the model at the global daily spend limit", async () => {
    const llm = new ScriptedLlm(memoryOr(replyJson(["ok"])), 6_000_000);
    w = await world({ llm });
    const p = await person(w);
    await p.say("hey");
    await p.wait(30);
    await p.say("hello");
    await p.wait(30);
    expect(llm.calls.filter((c) => c.task === "reply")).toHaveLength(1);
    expect(hers(await p.view()).at(-1)).toBe(LINES.outToday[0]);
  });

  it("limits messages per minute and message length", async () => {
    w = await world();
    const p = await person(w);
    for (let i = 0; i < 20; i++) await p.say(`m${i}`);
    await expect(p.say("m21")).rejects.toMatchObject({ code: "too_fast" });
    await expect(p.say("x".repeat(1001))).rejects.toMatchObject({ code: "bad_request" });
  });

  it("keeps no chat text in jobs", async () => {
    w = await world();
    const p = await person(w);
    await p.say("my secret word is zanzibar");
    expect(JSON.stringify(await w.db.select().from(jobs))).not.toContain("zanzibar");
    const [m] = await w.db.select().from(messages);
    expect(m!.body).not.toContain("zanzibar");
  });
});

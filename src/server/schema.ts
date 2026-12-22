import { sql } from "drizzle-orm";
import {
  bigint, bigserial, boolean, date, index, integer, jsonb, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid,
} from "drizzle-orm/pg-core";

const time = (name: string) => timestamp(name, { withTimezone: true, mode: "date" });

// Row level security is on for every table with no policies. The app connects as the table owner.
// If a browser key ever reaches the database directly, it sees nothing.

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  createdAt: time("created_at").notNull(),
  lastSeenAt: time("last_seen_at").notNull(),
  country: text("country").notNull(),
  tz: text("tz").notNull(),
  ageStatus: text("age_status", { enum: ["declared", "verified", "suspected_minor"] }).notNull(),
  consentVersion: text("consent_version").notNull(),
  mode: text("mode", { enum: ["normal", "support", "locked"] }).notNull().default("normal"),
  instant: boolean("instant").notNull().default(false),
  memoryOn: boolean("memory_on").notNull().default(true),
  retentionDays: integer("retention_days").notNull().default(30),
  activeDays: integer("active_days").notNull().default(0),
  lastActiveDate: text("last_active_date"),
  repliesSinceMemory: integer("replies_since_memory").notNull().default(0),
  deflections: integer("deflections").notNull().default(0),
}).enableRLS();

const userId = () => uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" });

/** One encryption key per user, wrapped by MASTER_KEY. Deleting it makes backups unreadable. */
export const userKeys = pgTable("user_keys", { userId: userId().primaryKey(), wrapped: text("wrapped").notNull() }).enableRLS();

export const sessions = pgTable("sessions", {
  tokenHash: text("token_hash").primaryKey(),
  userId: userId(),
  expiresAt: time("expires_at").notNull(),
}).enableRLS();

export const messages = pgTable(
  "messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    seq: bigserial("seq", { mode: "number" }).notNull(),
    userId: userId(),
    role: text("role", { enum: ["user", "jonna", "help", "notice"] }).notNull(),
    /** Encrypted. */
    body: text("body").notNull(),
    mediaId: text("media_id"),
    /** Set on the last message of a reply that told a story beat. */
    beatIndex: integer("beat_index"),
    clientId: text("client_id"),
    createdAt: time("created_at").notNull(),
    typingFrom: time("typing_from"),
    visibleAt: time("visible_at").notNull(),
    readAt: time("read_at"),
  },
  (t) => [index("messages_user_seq").on(t.userId, t.seq), uniqueIndex("messages_client").on(t.userId, t.clientId)],
).enableRLS();

export const memories = pgTable("memories", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: userId(),
  /** Encrypted. */
  body: text("body").notNull(),
  pinned: boolean("pinned").notNull().default(false),
  createdAt: time("created_at").notNull(),
}, (t) => [index("memories_user").on(t.userId)]).enableRLS();

export const summaries = pgTable("summaries", {
  userId: userId().primaryKey(),
  /** Encrypted. */
  body: text("body").notNull(),
  throughSeq: bigint("through_seq", { mode: "number" }).notNull(),
}).enableRLS();

export const storyState = pgTable("story_state", {
  userId: userId().primaryKey(),
  index: integer("index").notNull().default(0),
  toldOn: text("told_on"),
}).enableRLS();

export const mediaSeen = pgTable("media_seen", {
  userId: userId(),
  mediaId: text("media_id").notNull(),
  localDate: text("local_date").notNull(),
}, (t) => [primaryKey({ columns: [t.userId, t.mediaId] })]).enableRLS();

/** Payload never holds chat text. */
export const jobs = pgTable("jobs", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: userId(),
  type: text("type", { enum: ["reply", "memory"] }).notNull(),
  key: text("key").notNull().unique(),
  dueAt: time("due_at").notNull(),
  status: text("status", { enum: ["pending", "running", "done", "failed"] }).notNull().default("pending"),
  tries: integer("tries").notNull().default(0),
  lockedUntil: time("locked_until"),
  payload: jsonb("payload").$type<{ seq?: number; regen?: number }>().notNull().default(sql`'{}'::jsonb`),
}, (t) => [index("jobs_due").on(t.status, t.dueAt)]).enableRLS();

/** Survives account deletion without the link to the person. */
export const usage = pgTable("usage", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  day: date("day", { mode: "string" }).notNull(),
  replies: integer("replies").notNull().default(0),
  tokensIn: integer("tokens_in").notNull().default(0),
  tokensOut: integer("tokens_out").notNull().default(0),
  costMicros: integer("cost_micros").notNull().default(0),
}, (t) => [uniqueIndex("usage_user_day").on(t.userId, t.day), index("usage_day").on(t.day)]).enableRLS();

/** Counts only: no text and no user. */
export const safetyEvents = pgTable("safety_events", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  type: text("type").notNull(),
  day: date("day", { mode: "string" }).notNull(),
}).enableRLS();

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  expiresAt: time("expires_at").notNull(),
}).enableRLS();

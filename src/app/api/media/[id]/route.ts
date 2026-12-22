import { readFile } from "node:fs/promises";
import path from "node:path";
import { mediaById } from "@/content/media";
import { mayOpenMedia } from "@/server/chat";
import { AppError } from "@/server/errors";
import { userRoute } from "@/server/http";

const TYPES: Record<string, string> = { ".svg": "image/svg+xml", ".mp3": "audio/mpeg" };

/** Serves an item only to a person she already sent it to. */
export const GET = userRoute<{ params: Promise<{ id: string }> }>("media", async (req, deps, user, ctx) => {
  const item = mediaById.get((await ctx.params).id);
  if (!item || !(await mayOpenMedia(deps, user.id, item.id))) throw new AppError("not_found");
  const data = new Uint8Array(await readFile(path.join(process.cwd(), "src/content/media", item.file)));
  const headers: Record<string, string> = {
    "Content-Type": TYPES[path.extname(item.file)] ?? "application/octet-stream",
    "Accept-Ranges": "bytes",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
  };
  // Safari only plays audio from servers that answer byte ranges.
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (range) {
    const from = Number(range[1]);
    const to = Math.min(range[2] ? Number(range[2]) : data.length - 1, data.length - 1);
    if (from > to) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${data.length}` } });
    return new Response(data.slice(from, to + 1), { status: 206, headers: { ...headers, "Content-Range": `bytes ${from}-${to}/${data.length}` } });
  }
  return new Response(data, { headers });
});

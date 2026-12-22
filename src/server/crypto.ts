import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/** AES-256-GCM. The context binds a value to its user, so rows cannot be swapped between people. */
function seal(key: Buffer, plain: Buffer, context: string): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key, iv);
  c.setAAD(Buffer.from(context));
  const data = Buffer.concat([c.update(plain), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), data]).toString("base64");
}

function open(key: Buffer, sealed: string, context: string): Buffer {
  const b = Buffer.from(sealed, "base64");
  const d = createDecipheriv("aes-256-gcm", key, b.subarray(0, 12), { authTagLength: 16 });
  d.setAAD(Buffer.from(context));
  d.setAuthTag(b.subarray(12, 28));
  return Buffer.concat([d.update(b.subarray(28)), d.final()]);
}

export const newWrappedKey = (master: Buffer, userId: string) => seal(master, randomBytes(32), `key:${userId}`);

/** Encrypts and decrypts text for one user. */
export class UserCipher {
  private readonly key: Buffer;
  constructor(master: Buffer, private readonly userId: string, wrapped: string) {
    this.key = open(master, wrapped, `key:${userId}`);
  }
  encrypt = (text: string) => seal(this.key, Buffer.from(text, "utf8"), `text:${this.userId}`);
  decrypt = (sealed: string) => open(this.key, sealed, `text:${this.userId}`).toString("utf8");
}

export const newToken = () => randomBytes(32).toString("base64url");
export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

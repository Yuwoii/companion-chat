import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "node_modules/**", "drizzle/**", "next-env.d.ts", "test-results/**", "playwright-report/**"] },
  ...next,
  ...ts,
  // Chat text must never reach logs. Server code logs through src/server/log.ts only.
  { files: ["src/**"], ignores: ["src/server/log.ts"], rules: { "no-console": "error" } },
];

export default config;

import { connectDb } from "./config/db";
import { env } from "./config/env";
import { buildApp } from "./app";

async function main(): Promise<void> {
  await connectDb(env.mongoUri);

  const app = buildApp({
    jwtSecret: env.jwtSecret,
    authUsername: env.authUsername,
    authPassword: env.authPassword
  });

  app.listen(env.port, () => {
    console.log(`Server listening on port ${env.port}`);
  });
}

main().catch((err: unknown) => {
  console.error("Fatal startup error", err);
  process.exit(1);
});


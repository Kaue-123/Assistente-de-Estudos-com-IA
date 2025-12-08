import { buildApp } from "./app";
import env from "./config/env";

async function startServer() {
  const app = await buildApp();

  try {
    await app.listen({ port: env.port, host: "0.0.0.0" });
    console.log(`API de Estudos rodando em http://localhost:${env.port}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

startServer();


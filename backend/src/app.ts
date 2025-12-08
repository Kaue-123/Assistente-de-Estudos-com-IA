import Fastify, { FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import studyRoutes from "./routes/studyRoutes";

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: false,
    bodyLimit: 1024 * 1024, // 1 MB
  });

  await app.register(cors, {
    origin: true,
  });

  await app.register(studyRoutes);

  return app;
}


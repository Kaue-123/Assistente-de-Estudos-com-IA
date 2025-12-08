import { FastifyInstance } from "fastify";
import {
  flashcardsController,
  questionsController,
  summaryController,
} from "../controllers/studyController";

async function studyRoutes(app: FastifyInstance) {
  app.post("/resumo", summaryController);
  app.post("/flashcards", flashcardsController);
  app.post("/perguntas", questionsController);
  app.get("/health", async () => ({ status: "ok" }));
}

export default studyRoutes;


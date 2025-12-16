import { FastifyInstance, FastifyRequest } from "fastify";
import { dependenciesContainer } from "../container/dependencies";
import { FlashcardsBody, QuestionsBody, SummaryBody } from "../types/controllerTypes";

async function studyRoutes(app: FastifyInstance) {
  const studyController = dependenciesContainer.getStudyController();

  app.post("/resumo", (request, reply) =>
    studyController.summaryController(request as FastifyRequest<{ Body: SummaryBody }>, reply)
  );
  app.post("/flashcards", (request, reply) =>
    studyController.flashcardsController(request as FastifyRequest<{ Body: FlashcardsBody }>, reply)
  );
  app.post("/perguntas", (request, reply) =>
    studyController.questionsController(request as FastifyRequest<{ Body: QuestionsBody }>, reply)
  );
  app.get("/status", async () => ({ status: "ok" }));
}

export default studyRoutes;


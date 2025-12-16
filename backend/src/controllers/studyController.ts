import { FastifyReply, FastifyRequest } from "fastify";
import { StudyService } from "../services/studyService";
import { SummaryBody, FlashcardsBody, QuestionsBody } from "../types/controllerTypes";
import { coerceBoolean, extractTextField, normalizeQuestionType, sanitizeAmount } from "../utils/requestUtils";

export class StudyController {
  constructor(private readonly studyService: StudyService) {}

  async summaryController(request: FastifyRequest<{ Body: SummaryBody }>, reply: FastifyReply): Promise<FastifyReply> {

    const body = request.body ?? {};
    const text = extractTextField(body);
    const simpleExplanation = coerceBoolean(body.simpleExplanation ?? false);

    if (!text) {
      return reply.status(400).send({ error: "Forneça o campo 'text' (string) no corpo da requisição." });
    }

    try {
      const summary = await this.studyService.generateSummary(text, simpleExplanation);
      return reply.send({ summary });

    } catch (error) {
      console.log("Erro detalhado em /resumo:", error);
      request.log.error({ err: error }, "Erro em /resumo");
      return reply.status(500).send({ error: "Falha ao gerar resumo." });
    }
  }

  async flashcardsController(request: FastifyRequest<{ Body: FlashcardsBody }>, reply: FastifyReply): Promise<FastifyReply> {

    const body = request.body ?? {};
    const text = extractTextField(body);
    const safeAmount = sanitizeAmount(body.amount, {defaultValue: 5, min: 1, max: 20});

    if (!text) {
      return reply.status(400).send({ error: "Forneça o campo 'text' (string) no corpo da requisição." });
    }

    try {
      const result = await this.studyService.generateFlashcards(text, safeAmount);
      return reply.send(result);

    } catch (error) {
      console.log("Erro detalhado em /flashcards:", error);
      request.log.error({ err: error }, "Erro em /flashcards");
      return reply.status(500).send({ error: "Falha ao gerar flashcards." });
    }
  }

  async questionsController(request: FastifyRequest<{ Body: QuestionsBody }>, reply: FastifyReply): Promise<FastifyReply> {

    const body = request.body ?? {};
    const text = extractTextField(body);
    const questionType = normalizeQuestionType(body.type);
    const safeAmount = sanitizeAmount(body.amount, {defaultValue: 5, min: 1, max: 20});

    if (!text) {
      return reply.status(400).send({ error: "Forneça o campo 'text' (string) no corpo da requisição." });
    }

    try {
      const result = await this.studyService.generateQuestions(text, questionType, safeAmount);
      return reply.send(result);

    } catch (error) {
      console.log("Erro detalhado em /perguntas:", error);
      request.log.error({ err: error }, "Erro em /perguntas");
      return reply.status(500).send({ error: "Falha ao gerar perguntas de prática." });
    }
  }
}


import { FastifyReply, FastifyRequest } from "fastify";
import { generateFlashcards, generateQuestions, generateSummary } from "../services/studyService";
import { SummaryBody, FlashcardsBody, QuestionsBody } from "../types/controllerTypes";
import { coerceBoolean, extractTextField, normalizeQuestionType, sanitizeAmount } from "../utils/requestUtils";

export async function summaryController(
  request: FastifyRequest<{ Body: SummaryBody }>,
  reply: FastifyReply
) {
  const body = request.body ?? {};
  const text = extractTextField(body);
  const simpleExplanation = coerceBoolean(
    body.simpleExplanation ?? body.explicacaoSimples ?? false
  );

  if (!text) {
    return reply.status(400).send({
      error: "Forneça o campo 'text' (string) no corpo da requisição.",
    });
  }

  try {
    const summary = await generateSummary(text, simpleExplanation);
    return reply.send({ summary });
  } catch (error) {
    request.log.error({ err: error }, "Erro em /resumo");
    return reply.status(500).send({ error: "Falha ao gerar resumo." });
  }
}

export async function flashcardsController(
  request: FastifyRequest<{ Body: FlashcardsBody }>,
  reply: FastifyReply
) {
  const body = request.body ?? {};
  const text = extractTextField(body);
  const safeAmount = sanitizeAmount(body.amount ?? body.quantidade, {
    fallback: 5,
    min: 1,
    max: 20,
  });

  if (!text) {
    return reply.status(400).send({
      error: "Forneça o campo 'text' (string) no corpo da requisição.",
    });
  }

  try {
    const result = await generateFlashcards(text, safeAmount);
    return reply.send(result);
  } catch (error) {
    request.log.error({ err: error }, "Erro em /flashcards");
    return reply
      .status(500)
      .send({ error: "Falha ao gerar flashcards." });
  }
}

export async function questionsController(
  request: FastifyRequest<{ Body: QuestionsBody }>,
  reply: FastifyReply
) {
  const body = request.body ?? {};
  const text = extractTextField(body);
  const questionType = normalizeQuestionType(body.type ?? body.tipo);
  const safeAmount = sanitizeAmount(body.amount ?? body.quantidade, {
    fallback: 5,
    min: 1,
    max: 20,
  });

  if (!text) {
    return reply.status(400).send({
      error: "Forneça o campo 'text' (string) no corpo da requisição.",
    });
  }

  try {
    const result = await generateQuestions(text, questionType, safeAmount);
    return reply.send(result);
  } catch (error) {
    request.log.error({ err: error }, "Erro em /perguntas");
    return reply
      .status(500)
      .send({ error: "Falha ao gerar perguntas de prática." });
  }
}


import { ChatPrompt } from "../types/aiTypes";
import { QuestionType } from "../types/studyTypes";

const baseSystemPrompt =
  "Você é um assistente de estudos brasileiro. Produza explicações diretas, organizadas e fáceis de revisar.";

export function buildSummaryPrompt(text: string, simpleExplanation: boolean): ChatPrompt {
  const systemPrompt = `${baseSystemPrompt} Gere um resumo com seções claras em Markdown. Mantenha o contexto original e destaque exemplos importantes. ${
    simpleExplanation
      ? "Inclua ao final uma seção 'Explica como se eu tivesse 12 anos' com linguagem coloquial."
      : ""
  }`;

  const userPrompt = `Gere um resumo organizado para o conteúdo abaixo.
Texto:
"""
${text}
"""`;

  return { systemPrompt, userPrompt };
}

export function buildFlashcardsPrompt(text: string, amount: number): ChatPrompt {
  const systemPrompt = `${baseSystemPrompt} Produza flashcards em português no formato JSON válido com o shape {"flashcards":[{"question":"","answer":""}...]}.`;
  const userPrompt = `Crie até ${amount} flashcards didáticos (pergunta-resposta) sobre o texto abaixo. Evite perguntas triviais e mantenha o foco em conceitos-chave.
Texto:
"""
${text}
"""`;

  return { systemPrompt, userPrompt };
}

export function buildQuestionsPrompt(text: string, type: QuestionType, amount: number): ChatPrompt {
  const target =
    type === "multipla"
      ? "perguntas de múltipla escolha com 4 alternativas balanceadas."
      : type === "discursiva"
      ? "perguntas discursivas que estimulem explicações curtas."
      : "um mix equilibrado de perguntas objetivas e discursivas.";

  const systemPrompt = `${baseSystemPrompt} Gere um JSON válido no formato {"questions":[{"question":"","options":["A) ..."],"answer":"..."}]}. Se o tipo for discursiva, omita o campo 'options', mas mantenha 'answer' como gabarito.`;
  const userPrompt = `Crie ${amount} ${target} sobre o texto abaixo.
Texto:
"""
${text}
"""`;

  return { systemPrompt, userPrompt };
}


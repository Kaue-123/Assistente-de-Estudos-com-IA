import { useState } from "react";
import "./App.css";

type Flashcard = {
  question: string;
  answer: string;
};

type GeneratedQuestion = {
  question: string;
  options?: string[];
  answer?: string;
};

type ActionKey = "summary" | "flashcards" | "questions" | null;

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

async function postJson<T>(endpoint: string, payload: Record<string, unknown>) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let detail = "Erro ao chamar a IA.";
    try {
      const errorBody = await response.json();
      detail =
        errorBody?.erro ||
        errorBody?.error ||
        errorBody?.message ||
        detail;
    } catch {
      detail = await response.text();
    }
    throw new Error(detail);
  }

  return (await response.json()) as T;
}

function App() {
  const [text, setText] = useState("");
  const [simpleExplanation, setSimpleExplanation] = useState(false);
  const [summary, setSummary] = useState("");
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [loading, setLoading] = useState<ActionKey>(null);
  const [error, setError] = useState<string | null>(null);

  const disabled = text.trim().length === 0 || loading !== null;

  async function handleSummary() {
    if (!text.trim()) return;
    await runRequest("summary", async () => {
      const data = await postJson<{ summary: string }>("/resumo", {
        text,
        simpleExplanation,
      });
      setSummary(data.summary ?? "");
    });
  }

  async function handleFlashcards() {
    if (!text.trim()) return;
    await runRequest("flashcards", async () => {
      const data = await postJson<{ flashcards: Flashcard[] }>("/flashcards", {
        text,
        amount: 6,
      });
      setFlashcards(data.flashcards ?? []);
    });
  }

  async function handleQuestions() {
    if (!text.trim()) return;
    await runRequest("questions", async () => {
      const data = await postJson<{ questions: GeneratedQuestion[] }>(
        "/perguntas",
        {
          text,
          type: "mista",
          amount: 5,
        }
      );
      setQuestions(data.questions ?? []);
    });
  }

  async function runRequest(action: Exclude<ActionKey, null>, fn: () => Promise<void>) {
    setLoading(action);
    setError(null);
    try {
      await fn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo deu errado.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Assistente de Estudos com IA</p>
          <h1>Gere resumo, flashcards e perguntas em minutos.</h1>
          <p className="hero-subtitle">
            Cole qualquer conteúdo, selecione a ação desejada e visualize
            imediatamente os materiais de revisão.
          </p>
        </div>
      </header>

      <main className="grid">
        <section className="panel input-panel">
          <label htmlFor="study-input">Texto para análise</label>
          <textarea
            id="study-input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Cole aqui aulas, anotações, artigos..."
          />

          <label className="checkbox">
            <input
              type="checkbox"
              checked={simpleExplanation}
              onChange={(event) => setSimpleExplanation(event.target.checked)}
            />
            Explicar também em linguagem simples
          </label>

          <div className="actions">
            <button
              onClick={handleSummary}
              disabled={disabled}
              className="primary"
            >
              {loading === "summary" ? "Gerando resumo..." : "Gerar resumo"}
            </button>
            <button onClick={handleFlashcards} disabled={disabled}>
              {loading === "flashcards"
                ? "Gerando flashcards..."
                : "Gerar flashcards"}
            </button>
            <button onClick={handleQuestions} disabled={disabled}>
              {loading === "questions"
                ? "Gerando perguntas..."
                : "Gerar perguntas"}
            </button>
          </div>

          {error && <p className="error-box">{error}</p>}
          <p className="api-hint">
            Usando: <code>{API_BASE}</code>
          </p>
        </section>

        <section className="panel results-panel">
          {summary ? (
            <article className="result-block">
              <h2>Resumo</h2>
              <div className="text-result">{summary}</div>
            </article>
          ) : (
            <p className="placeholder">
              Os resultados aparecerão aqui após a primeira geração.
            </p>
          )}

          {flashcards.length > 0 && (
            <article className="result-block">
              <h2>Flashcards</h2>
              <ul className="card-grid">
                {flashcards.map((card, index) => (
                  <li key={`${card.question}-${index}`}>
                    <p className="label">Pergunta {index + 1}</p>
                    <strong>{card.question}</strong>
                    <p className="answer">{card.answer}</p>
                  </li>
                ))}
              </ul>
            </article>
          )}

          {questions.length > 0 && (
            <article className="result-block">
              <h2>Perguntas de prova</h2>
              <ol className="question-list">
                {questions.map((item, index) => (
                  <li key={`${item.question}-${index}`}>
                    <p className="question-text">{item.question}</p>
                    {item.options && (
                      <ul className="options-list">
                        {item.options.map((option) => (
                          <li key={option}>{option}</li>
                        ))}
                      </ul>
                    )}
                    {item.answer && (
                      <p className="answer">
                        <span>Resposta:</span> {item.answer}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </article>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

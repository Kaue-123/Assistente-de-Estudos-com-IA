import dotenv from "dotenv";

dotenv.config();

const port = Number(process.env.PORT ?? 4000);
const openaiKey = process.env.OPENAI_API_KEY;
const openaiModel = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

if (!openaiKey) {
  throw new Error(
    "Defina a variável de ambiente OPENAI_API_KEY antes de iniciar o servidor."
  );
}

const env = {
  port,
  openaiKey,
  openaiModel,
};

export default env;


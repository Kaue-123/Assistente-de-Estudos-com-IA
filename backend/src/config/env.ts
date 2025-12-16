import dotenv from "dotenv";

dotenv.config();

const port = Number(process.env.PORT);
const openaiApiKey = process.env.OPENAI_API_KEY;
const openaiModel = process.env.OPENAI_MODEL;

if (!port) {
  throw new Error(
    "Defina a variável de ambiente PORT antes de iniciar o servidor."
  );
}

if (!openaiApiKey) {
  throw new Error(
    "Defina a variável de ambiente OPENAI_API_KEY antes de iniciar o servidor."
  );
}

if (!openaiModel) {
  throw new Error(
    "Defina a variável de ambiente OPENAI_MODEL antes de iniciar o servidor."
  )
}

const env = {
  port,
  openaiApiKey,
  openaiModel,
};

export default env;


# Assistente de Estudos com IA

Projeto full-stack em TypeScript que gera resumos, flashcards e perguntas a partir de qualquer texto, utilizando React no frontend e Node.js + Fastify no backend, com integração com a API da OpenAI.

## Funcionalidades

- **Resumos**: Gera resumos organizados em Markdown a partir de textos, com opção de explicação simplificada
- **Flashcards**: Cria flashcards didáticos (pergunta-resposta) em formato JSON
- **Perguntas de Prática**: Gera perguntas de múltipla escolha, discursivas ou mistas

## Estrutura

- `backend/`: API REST construída com Fastify que expõe os endpoints de estudo
- `frontend/`: Interface React com Vite para interagir com a API

## Pré-requisitos

- Node.js 20+
- Conta na OpenAI para obter uma `OPENAI_API_KEY` (https://platform.openai.com/api-keys)

## Configuração do Backend

1. Dentro de `backend/`, crie um arquivo `.env` a partir do template:

   ```bash
   cd backend
   cp env.example .env
   ```

2. Preencha as variáveis de ambiente:

   | Variável          | Descrição                                                                 |
   | ----------------- | ------------------------------------------------------------------------- |
   | `OPENAI_API_KEY`  | Sua chave da OpenAI (https://platform.openai.com/api-keys)               |
   | `OPENAI_MODEL`    | Modelo a ser usado (ex.: `gpt-4o-mini`, `gpt-3.5-turbo`)                 |
   | `PORT`            | Porta local da API (padrão `4000`)                                       |

3. Instale as dependências e inicie o servidor:

   ```bash
   npm install
   npm run dev     # recompila automaticamente com nodemon
   # ou
   npm run build && npm start
   ```

O servidor estará rodando em `http://localhost:4000` (ou na porta configurada).

Se `OPENAI_API_KEY` não estiver definido, o servidor abortará a inicialização com uma mensagem clara.

## API Endpoints

### `POST /resumo`

Gera um resumo do texto fornecido.

**Body:**
```json
{
  "text": "Texto para resumir...",
  "simpleExplanation": false
}
```

**Parâmetros:**
- `text` (obrigatório): Texto a ser resumido
- `simpleExplanation` (opcional): Se `true`, adiciona uma seção com explicação simplificada

**Resposta:**
```json
{
  "summary": "Resumo em Markdown..."
}
```

### `POST /flashcards`

Gera flashcards em formato JSON.

**Body:**
```json
{
  "text": "Texto sobre o assunto...",
  "amount": 5
}
```

**Parâmetros:**
- `text` (obrigatório): Texto sobre o qual gerar flashcards
- `amount` (opcional): Número de flashcards (1-20, padrão: 5)

**Resposta:**
```json
{
  "flashcards": [
    {
      "question": "Pergunta?",
      "answer": "Resposta."
    }
  ],
  "raw": "Resposta bruta da IA..."
}
```

### `POST /perguntas`

Gera perguntas de prática (múltipla escolha, discursivas ou mistas).

**Body:**
```json
{
  "text": "Texto sobre o assunto...",
  "type": "mista",
  "amount": 5
}
```

**Parâmetros:**
- `text` (obrigatório): Texto sobre o qual gerar perguntas
- `type` (opcional): Tipo de pergunta - `"multipla"`, `"discursiva"` ou `"mista"` (padrão: `"mista"`)
- `amount` (opcional): Número de perguntas (1-20, padrão: 5)

**Resposta:**
```json
{
  "questions": [
    {
      "question": "Pergunta?",
      "options": ["A) Opção 1", "B) Opção 2", ...],
      "answer": "Resposta correta"
    }
  ],
  "raw": "Resposta bruta da IA..."
}
```

> **Nota**: O campo `options` aparece apenas para perguntas de múltipla escolha. Para perguntas discursivas, apenas `question` e `answer` são retornados.

### `GET /health`

Endpoint de verificação de saúde da API.

**Resposta:**
```json
{
  "status": "ok"
}
```

## Configuração do Frontend

1. Crie o arquivo `.env` no diretório `frontend`:

   ```bash
   cd frontend
   cp env.example .env
   ```

2. Configure a URL da API (caso o backend rode em outra origem):

   ```
   VITE_API_URL=http://localhost:4000
   ```

3. Instale as dependências e inicie o servidor de desenvolvimento:

   ```bash
   npm install
   npm run dev  # abre em http://localhost:5173
   ```

O app exibe um textarea, botões de ação e as respostas estruturadas (resumo, flashcards e perguntas) usando o endpoint configurado.

- **Routes**: Define os endpoints HTTP
- **Controller**: Valida entrada e trata erros
- **Service**: Orquestra a lógica de negócio
- **AI Service**: Gerencia comunicação com a OpenAI
- **Prompts**: Constrói instruções para a IA baseadas nas escolhas do usuário

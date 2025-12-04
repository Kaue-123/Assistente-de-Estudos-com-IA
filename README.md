# Assistente de Estudos com IA

Projeto full-stack em JavaScript/TypeScript que gera resumos, flashcards e perguntas a partir de qualquer texto, conectando um frontend React (a ser criado) com uma API Node.js + Fastify.

## Estrutura

- `backend/`: API REST que expõe `/resumo`, `/flashcards` e `/perguntas`, além de `/health`.
- `frontend/`: será adicionado em seguida para consumir a API e entregar a experiência de estudos.

## Pré-requisitos

- Node.js 20+
- Conta em um provedor compatível com a SDK oficial da OpenAI (ou compatível) para obter um `OPENAI_API_KEY`.

## Configurando variáveis de ambiente (backend)

1. Dentro de `backend/`, crie um arquivo `.env` a partir do template:

   ```bash
   cd backend
   cp env.example .env
   ```

2. Preencha os campos:

   | Variável          | Descrição                                                                 |
   | ----------------- | ------------------------------------------------------------------------- |
   | `OPENAI_API_KEY`  | Sua chave da OpenAI (https://platform.openai.com/api-keys). |
   | `OPENAI_MODEL`    | Modelo a ser usado (ex.: `gpt-4o-mini`).                                  |
   | `PORT`            | Porta local da API (padrão `4000`).                                       |

3. Instale dependências e rode o backend:

   ```bash
   npm install
   npm run dev     # recompila automaticamente com nodemon
   # ou
   npm run build && npm start
   ```

Se `OPENAI_API_KEY` não estiver definido, o servidor abortará a inicialização com uma mensagem clara.

## Próximos passos

- Implementar o frontend (`frontend/`) com textarea, botões e visualização dos resultados.
- Integrar loaders, histórico local e exportações (JSON/TXT/PDF) conforme roadmap.
- Opcional: adicionar upload de PDF, tema escuro/claro, Pomodoro e modo “explica como se eu tivesse 12 anos”.

Quando o frontend estiver configurado, adicionaremos um `.env` próprio (por exemplo, `VITE_API_BASE_URL`) para facilitar a comunicação com a API.

## Frontend (Vite + React)

Interface bem simples para interagir com as rotas do backend.

1. Crie o arquivo `.env` do frontend:

   ```bash
   cd frontend
   cp env.example .env
   ```

   Ajuste `VITE_API_URL` caso o backend rode em outra origem.

2. Instale e rode:

   ```bash
   npm install
   npm run dev  # abre em http://localhost:5173
   ```

O app exibe um textarea, botões de ação e as respostas estruturadas (resumo, flashcards e perguntas) usando o endpoint configurado.


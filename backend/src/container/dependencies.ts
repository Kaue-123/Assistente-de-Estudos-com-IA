import OpenAI from "openai";
import { AiService } from "../services/aiService";
import { StudyService } from "../services/studyService";
import { StudyController } from "../controllers/studyController";
import env from "../config/env";
import { model } from "../config/openai";

/**
 * Container de dependências para gerenciar a criação e injeção de dependências
 */
export class DependenciesContainer {
  private _aiService: AiService | null = null;
  private _studyService: StudyService | null = null;
  private _studyController: StudyController | null = null;

  /**
   * Cria e retorna uma instância de AiService
   */
  getAiService(): AiService {
    if (!this._aiService) {
      this._aiService = new AiService(new OpenAI({ apiKey: env.openaiApiKey }), model);
    }
    return this._aiService;
  }

  /**
   * Cria e retorna uma instância de StudyService
   */
  getStudyService(): StudyService {
    if (!this._studyService) {
      this._studyService = new StudyService(this.getAiService());
    }
    return this._studyService;
  }

  /**
   * Cria e retorna uma instância de StudyController
   */
  getStudyController(): StudyController {
    if (!this._studyController) {
      this._studyController = new StudyController(this.getStudyService());
    }
    return this._studyController;
  }
}

export const dependenciesContainer = new DependenciesContainer();


import type { Prompt } from "@/types/content";
import { chatgptMapaExcel } from "./chatgpt-mapa-excel";
import { chatgptNotasACorreo } from "./chatgpt-notas-a-correo";
import { claudeAuditarContrato } from "./claude-auditar-contrato";
import { claudeReescribirSeccion } from "./claude-reescribir-seccion";
import { cursorDepurarConContexto } from "./cursor-depurar-con-contexto";
import { cursorPlanAntesDeEditar } from "./cursor-plan-antes-de-editar";
import { geminiResumirHiloGmail } from "./gemini-resumir-hilo-gmail";
import { lovablePrimerPromptSinAlcance } from "./lovable-primer-prompt-sin-alcance";
import { midjourneyStillProducto } from "./midjourney-still-producto";
import { notebooklmBriefingDeFuentes } from "./notebooklm-briefing-de-fuentes";
import { perplexityInvestigarCompetidor } from "./perplexity-investigar-competidor";

export const catalogPrompts: Prompt[] = [
  claudeAuditarContrato,
  claudeReescribirSeccion,
  chatgptNotasACorreo,
  perplexityInvestigarCompetidor,
  cursorDepurarConContexto,
  cursorPlanAntesDeEditar,
  lovablePrimerPromptSinAlcance,
  notebooklmBriefingDeFuentes,
  geminiResumirHiloGmail,
  midjourneyStillProducto,
  chatgptMapaExcel,
];

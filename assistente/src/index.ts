// Assistente de IA do site da Quimera Tech (Cloudflare Worker + Google Gemini).
//
// O site manda a conversa para POST /chat; o Worker valida, chama o Gemini com
// a chave guardada como segredo (nunca vai para o navegador), filtra a
// resposta e devolve { reply }. Só aceita pedidos vindos dos endereços em
// ALLOWED_ORIGINS e limita a quantidade de mensagens por IP.

import { ApiError, GoogleGenAI } from "@google/genai";
import { CONTATO, SYSTEM_PROMPT } from "./conhecimento.ts";
import { EntradaInvalida, filtrarResposta, validarConversa } from "./protecao.ts";

export interface Env {
  GEMINI_API_KEY: string;
  ALLOWED_ORIGINS: string;
  MODEL?: string;
  /** Só para testes locais: aponta para um servidor que imita a API. */
  GEMINI_BASE_URL?: string;
  LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const RESPOSTA_RESERVA =
  `Não consegui responder agora. Fale com a gente pelo WhatsApp ${CONTATO.whatsapp}, que respondemos rapidinho.`;

function cabecalhosCors(origem: string | null, env: Env): Record<string, string> {
  const permitidas = env.ALLOWED_ORIGINS.split(",").map((o) => o.trim()).filter(Boolean);
  const cabecalhos: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (origem && permitidas.includes(origem)) cabecalhos["Access-Control-Allow-Origin"] = origem;
  return cabecalhos;
}

function json(dados: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(dados), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cors },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origem = request.headers.get("Origin");
    const cors = cabecalhosCors(origem, env);
    const origemPermitida = "Access-Control-Allow-Origin" in cors;

    if (url.pathname !== "/chat") return json({ error: "não encontrado" }, 404, cors);
    if (request.method === "OPTIONS") return new Response(null, { status: origemPermitida ? 204 : 403, headers: cors });
    if (request.method !== "POST") return json({ error: "método não permitido" }, 405, cors);
    if (!origemPermitida) return json({ error: "origem não permitida" }, 403, cors);

    if (env.LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") ?? "desconhecido";
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) {
        return json({ reply: "Muitas mensagens em pouco tempo. Espere um minuto ou chame no WhatsApp." }, 429, cors);
      }
    }

    let mensagens;
    try {
      if (Number(request.headers.get("Content-Length") ?? 0) > 20_000) throw new EntradaInvalida("pedido grande demais");
      mensagens = validarConversa(await request.json());
    } catch (erro) {
      const motivo = erro instanceof EntradaInvalida ? erro.message : "formato inválido";
      return json({ error: motivo }, 400, cors);
    }

    const ai = new GoogleGenAI({
      apiKey: env.GEMINI_API_KEY,
      ...(env.GEMINI_BASE_URL ? { httpOptions: { baseUrl: env.GEMINI_BASE_URL } } : {}),
    });

    // Tenta os modelos na ordem; se um estiver ocupado, sem cota ou indisponível,
    // passa para o próximo. Outros erros (chave inválida, pedido ruim) param aqui.
    const modelos = (env.MODEL || "gemini-3.5-flash").split(",").map((m) => m.trim()).filter(Boolean);
    const contents = mensagens.map((m) => ({
      // O Gemini chama a resposta da IA de "model".
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    for (const [i, model] of modelos.entries()) {
      try {
        const resposta = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            maxOutputTokens: 2048,
            // Se o modelo não responder em 12s, passa para o próximo da lista.
            httpOptions: { timeout: 12_000 },
          },
        });

        if (resposta.promptFeedback?.blockReason) {
          return json({ reply: "Prefiro não responder isso. Posso ajudar com algo sobre os serviços da Quimera Tech?" }, 200, cors);
        }

        const texto = (resposta.text ?? "").trim();
        return json({ reply: texto ? filtrarResposta(texto) : RESPOSTA_RESERVA }, 200, cors);
      } catch (erro) {
        const status = erro instanceof ApiError ? erro.status : 0;
        console.error(`Gemini (${model}) ${status || "falha"}: ${erro instanceof Error ? erro.message : erro}`);
        const tentarOutro = [0, 404, 429, 500, 503].includes(status) && i < modelos.length - 1;
        if (!tentarOutro) break;
      }
    }
    return json({ reply: RESPOSTA_RESERVA }, 502, cors);
  },
};

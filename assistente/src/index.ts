// Assistente de IA do site da Quimera Tech (Cloudflare Worker).
//
// O site manda a conversa para POST /chat; o Worker valida, chama a Claude API
// com a chave guardada como segredo (nunca vai para o navegador), filtra a
// resposta e devolve { reply }. Só aceita pedidos vindos dos endereços em
// ALLOWED_ORIGINS e limita a quantidade de mensagens por IP.

import Anthropic from "@anthropic-ai/sdk";
import { CONTATO, SYSTEM_PROMPT } from "./conhecimento.ts";
import { EntradaInvalida, filtrarResposta, validarConversa } from "./protecao.ts";

export interface Env {
  ANTHROPIC_API_KEY: string;
  ALLOWED_ORIGINS: string;
  MODEL?: string;
  /** Só para testes locais: aponta para um servidor que imita a API. */
  ANTHROPIC_BASE_URL?: string;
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

    const client = new Anthropic({
      apiKey: env.ANTHROPIC_API_KEY,
      baseURL: env.ANTHROPIC_BASE_URL || undefined,
      maxRetries: 1,
      timeout: 25_000,
    });

    try {
      const resposta = await client.beta.messages.create({
        model: env.MODEL || "claude-opus-5-5",
        max_tokens: 1500,
        output_config: { effort: "low" },
        // Se o modelo recusar por segurança, a API tenta de novo em outro modelo
        // na mesma chamada, sem o visitante perceber.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        cache_control: { type: "ephemeral" },
        system: SYSTEM_PROMPT,
        messages: mensagens,
      });

      if (resposta.stop_reason === "refusal") {
        return json({ reply: "Prefiro não responder isso. Posso ajudar com algo sobre os serviços da Quimera Tech?" }, 200, cors);
      }

      const texto = resposta.content
        .filter((bloco): bloco is Anthropic.Beta.BetaTextBlock => bloco.type === "text")
        .map((bloco) => bloco.text)
        .join("\n")
        .trim();

      return json({ reply: texto ? filtrarResposta(texto) : RESPOSTA_RESERVA }, 200, cors);
    } catch (erro) {
      if (erro instanceof Anthropic.RateLimitError) {
        return json({ reply: RESPOSTA_RESERVA }, 503, cors);
      }
      if (erro instanceof Anthropic.APIError) {
        console.error(`Claude API ${erro.status}: ${erro.message}`);
      } else {
        console.error("Falha ao chamar a Claude API", erro);
      }
      return json({ reply: RESPOSTA_RESERVA }, 502, cors);
    }
  },
};

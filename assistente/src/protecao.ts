// Proteções que não dependem da IA: o que entra é validado e limitado, e o que
// sai passa por um filtro que remove qualquer contato ou documento que não seja
// um canal oficial da Quimera Tech.

import { CONTATO } from "./conhecimento.ts";

export const LIMITES = {
  mensagens: 16, // histórico máximo enviado (8 trocas)
  caracteresPorMensagem: 600,
  caracteresTotais: 6000,
};

export type Mensagem = { role: "user" | "assistant"; content: string };

export class EntradaInvalida extends Error {}

/** Valida o corpo do pedido e devolve o histórico limpo. */
export function validarConversa(corpo: unknown): Mensagem[] {
  if (!corpo || typeof corpo !== "object" || !Array.isArray((corpo as { messages?: unknown }).messages)) {
    throw new EntradaInvalida("formato inválido");
  }
  const bruto = (corpo as { messages: unknown[] }).messages.slice(-LIMITES.mensagens);
  const mensagens: Mensagem[] = [];
  let total = 0;

  for (const item of bruto) {
    if (!item || typeof item !== "object") throw new EntradaInvalida("mensagem inválida");
    const { role, content } = item as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      throw new EntradaInvalida("mensagem inválida");
    }
    const texto = content.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();
    if (!texto) throw new EntradaInvalida("mensagem vazia");
    if (texto.length > LIMITES.caracteresPorMensagem) throw new EntradaInvalida("mensagem longa demais");
    total += texto.length;
    mensagens.push({ role, content: texto });
  }

  // A conversa precisa começar e terminar com o visitante e alternar os papéis.
  while (mensagens.length && mensagens[0].role !== "user") mensagens.shift();
  if (!mensagens.length || mensagens[mensagens.length - 1].role !== "user") {
    throw new EntradaInvalida("a última mensagem deve ser do visitante");
  }
  for (let i = 1; i < mensagens.length; i++) {
    if (mensagens[i].role === mensagens[i - 1].role) throw new EntradaInvalida("papéis fora de ordem");
  }
  if (total > LIMITES.caracteresTotais) throw new EntradaInvalida("conversa longa demais");
  return mensagens;
}

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CPF = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g;
const CNPJ = /\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g;
const CARTAO = /\b(?:\d[ -]?){13,19}\b/g;
// Telefones brasileiros: (11) 91234-5678, 11912345678, +55 11 91234 5678...
const TELEFONE = /(?:\+?55[\s-]?)?\(?\b\d{2}\)?[\s-]?9?\d{4}[\s-]?\d{4}\b/g;

const soDigitos = (texto: string) => texto.replace(/\D/g, "");
const WHATSAPP_OFICIAL = soDigitos(CONTATO.whatsapp); // 11949347449

/** Remove da resposta qualquer contato ou documento que não seja oficial. */
export function filtrarResposta(texto: string): string {
  return texto
    .replace(EMAIL, (email) => (email.toLowerCase() === CONTATO.email ? email : "[contato removido]"))
    .replace(CNPJ, "[documento removido]")
    .replace(CPF, "[documento removido]")
    .replace(CARTAO, (numero) =>
      soDigitos(numero).endsWith(WHATSAPP_OFICIAL) ? numero : "[número removido]",
    )
    .replace(TELEFONE, (numero) =>
      soDigitos(numero).endsWith(WHATSAPP_OFICIAL) ? numero : "[contato removido]",
    );
}

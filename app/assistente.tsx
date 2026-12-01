"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useRef, useState } from "react";
import acenando from "./assets/mascote/acenando.webp";
import apontando from "./assets/mascote/apontando.webp";
import dormindo from "./assets/mascote/dormindo.webp";
import pensando from "./assets/mascote/pensando.webp";
import rosto from "./assets/mascote/rosto.webp";

type Mensagem = { role: "user" | "assistant"; content: string; local?: boolean; erro?: boolean };

const WHATSAPP = "https://wa.me/5511949347449?text=Ol%C3%A1%2C%20vim%20pelo%20assistente%20do%20site%20da%20Quimera%20Tech.";
const LIMITE_PERGUNTAS = 8;
const MAX_CARACTERES = 600;

const SUGESTOES = [
  "Quais serviços vocês fazem?",
  "Vocês criam aplicativos?",
  "Como funciona o processo?",
  "Quanto custa um site?",
];

const BOAS_VINDAS: Mensagem = {
  role: "assistant",
  local: true,
  content:
    "Oi! Sou o assistente virtual da **Quimera Tech**. Posso explicar nossos serviços, mostrar projetos e tirar dúvidas sobre como funciona. Por onde começamos?",
};

/** Mostra o texto com segurança: sem HTML, só negrito e links para os canais oficiais. */
function formatar(texto: string): React.ReactNode[] {
  const partes =
    /(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|https:\/\/wa\.me\/\d+|\(11\) 94934-7449|quimera\.techy@gmail\.com)/g;
  const link = (chave: number, destino: string, rotulo: React.ReactNode) => {
    if (destino.startsWith("https://wa.me/5511949347449")) {
      return (
        <a key={chave} href={WHATSAPP} target="_blank" rel="noreferrer">
          {rotulo}
        </a>
      );
    }
    if (destino === "mailto:quimera.techy@gmail.com" || destino === "quimera.techy@gmail.com") {
      return (
        <a key={chave} href="mailto:quimera.techy@gmail.com">
          {rotulo}
        </a>
      );
    }
    // Qualquer outro link vira texto simples.
    return <React.Fragment key={chave}>{rotulo}</React.Fragment>;
  };

  return texto.split("\n").map((linha, i) => (
    <React.Fragment key={i}>
      {i > 0 && <br />}
      {linha.split(partes).map((trecho, j) => {
        if (!trecho) return null;
        const markdown = trecho.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (markdown) return link(j, markdown[2], markdown[1].replace(/\*\*/g, ""));
        if (trecho.startsWith("**") && trecho.endsWith("**")) {
          const negrito = <strong>{trecho.slice(2, -2)}</strong>;
          if (trecho.includes("94934-7449")) return link(j, "https://wa.me/5511949347449", negrito);
          if (trecho.includes("quimera.techy@gmail.com")) return link(j, "quimera.techy@gmail.com", negrito);
          return <React.Fragment key={j}>{negrito}</React.Fragment>;
        }
        if (trecho.startsWith("https://wa.me/")) return link(j, trecho, "WhatsApp");
        if (trecho === "(11) 94934-7449") return link(j, "https://wa.me/5511949347449", trecho);
        if (trecho === "quimera.techy@gmail.com") return link(j, trecho, trecho);
        return <React.Fragment key={j}>{trecho}</React.Fragment>;
      })}
    </React.Fragment>
  ));
}

/** Histórico para o servidor: sem mensagens locais e sem perguntas que ficaram sem resposta. */
function historico(mensagens: Mensagem[]) {
  const reais = mensagens.filter((m) => !m.local);
  return reais
    .filter((m, i) => !(m.role === "user" && reais[i + 1]?.role === "user"))
    .map(({ role, content }) => ({ role, content }));
}

export default function Assistente({ url }: { url: string }) {
  const [aberto, setAberto] = useState(false);
  const [mensagens, setMensagens] = useState<Mensagem[]>([BOAS_VINDAS]);
  const [texto, setTexto] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [convite, setConvite] = useState(false);
  const listaRef = useRef<HTMLDivElement>(null);
  const campoRef = useRef<HTMLTextAreaElement>(null);

  const perguntas = mensagens.filter((m) => m.role === "user").length;
  const esgotado = perguntas >= LIMITE_PERGUNTAS;

  // Balão de convite, uma vez por visita.
  useEffect(() => {
    let jaViu = false;
    try {
      jaViu = sessionStorage.getItem("qt-assistente-convite") === "1";
    } catch {}
    if (jaViu) return;
    const timer = window.setTimeout(() => {
      setConvite(true);
      try {
        sessionStorage.setItem("qt-assistente-convite", "1");
      } catch {}
    }, 7000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    listaRef.current?.scrollTo({ top: listaRef.current.scrollHeight, behavior: "smooth" });
  }, [mensagens, carregando]);

  useEffect(() => {
    if (!aberto) return;
    setConvite(false);
    campoRef.current?.focus();
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  async function enviar(conteudo: string) {
    const pergunta = conteudo.trim().slice(0, MAX_CARACTERES);
    if (!pergunta || carregando || esgotado) return;

    const novas: Mensagem[] = [...mensagens, { role: "user", content: pergunta }];
    setMensagens(novas);
    setTexto("");
    setCarregando(true);
    setFalhou(false);

    const controle = new AbortController();
    const limite = window.setTimeout(() => controle.abort(), 30000);
    try {
      const resposta = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historico(novas) }),
        signal: controle.signal,
      });
      const dados = (await resposta.json().catch(() => ({}))) as { reply?: string };
      if (!dados.reply) throw new Error(`status ${resposta.status}`);
      setMensagens([...novas, { role: "assistant", content: dados.reply }]);
      if (!resposta.ok) setFalhou(true);
    } catch {
      setFalhou(true);
      setMensagens([
        ...novas,
        {
          role: "assistant",
          local: true,
          erro: true,
          content: "Não consegui responder agora. Fale com a gente pelo WhatsApp (11) 94934-7449, que respondemos rapidinho.",
        },
      ]);
    } finally {
      window.clearTimeout(limite);
      setCarregando(false);
    }
  }

  return (
    <>
      {convite && !aberto && (
        <button className="assistente-convite" type="button" onClick={() => setAberto(true)}>
          <img className="assistente-convite-mascote" src={apontando} alt="" />
          <span>Dúvidas sobre sites, sistemas ou apps?</span>
          <b>Pergunte ao assistente</b>
          <i
            role="button"
            aria-label="Fechar convite"
            onClick={(e) => {
              e.stopPropagation();
              setConvite(false);
            }}
          >
            ×
          </i>
        </button>
      )}

      <button
        className={aberto ? "assistente-botao is-open" : "assistente-botao"}
        type="button"
        aria-label={aberto ? "Fechar assistente" : "Abrir assistente de IA"}
        aria-expanded={aberto}
        onClick={() => setAberto((v) => !v)}
      >
        <img src={rosto} alt="" />
        <span aria-hidden="true">IA</span>
      </button>

      <section
        className={aberto ? "assistente is-open" : "assistente"}
        role="dialog"
        aria-label="Assistente da Quimera Tech"
        aria-hidden={!aberto}
      >
        <header className="assistente-topo">
          <span className="assistente-avatar">
            <img src={rosto} alt="" />
          </span>
          <div>
            <strong>Assistente Quimera</strong>
            <small>
              <i aria-hidden="true" /> IA · responde na hora
            </small>
          </div>
          <button type="button" aria-label="Fechar" onClick={() => setAberto(false)}>
            ×
          </button>
        </header>

        <div className="assistente-lista" ref={listaRef} aria-live="polite">
          {mensagens.length === 1 && (
            <img className="assistente-boasvindas" src={acenando} alt="" />
          )}
          {mensagens.map((m, i) =>
            m.erro ? (
              <div key={i} className="assistente-erro">
                <img src={dormindo} alt="" />
                <div className="assistente-msg da-ia">{formatar(m.content)}</div>
              </div>
            ) : (
              <div key={i} className={`assistente-msg ${m.role === "user" ? "de-voce" : "da-ia"}`}>
                {formatar(m.content)}
              </div>
            ),
          )}
          {carregando && (
            <div className="assistente-pensando" aria-label="Digitando">
              <img src={pensando} alt="" />
              <div className="assistente-msg da-ia digitando">
                <i />
                <i />
                <i />
              </div>
            </div>
          )}
          {mensagens.length === 1 && (
            <div className="assistente-sugestoes">
              {SUGESTOES.map((s) => (
                <button key={s} type="button" onClick={() => enviar(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          {(falhou || esgotado || perguntas >= 2) && (
            <a className="assistente-humano" href={WHATSAPP} target="_blank" rel="noreferrer">
              Falar com uma pessoa no WhatsApp <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <form
          className="assistente-campo"
          onSubmit={(e) => {
            e.preventDefault();
            enviar(texto);
          }}
        >
          <textarea
            ref={campoRef}
            rows={1}
            value={texto}
            maxLength={MAX_CARACTERES}
            disabled={esgotado}
            placeholder={esgotado ? "Para continuar, chame no WhatsApp" : "Escreva sua pergunta"}
            aria-label="Sua pergunta"
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                enviar(texto);
              }
            }}
          />
          <button type="submit" aria-label="Enviar" disabled={!texto.trim() || carregando || esgotado}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12 20 4l-6 16-2.5-6.5Z" />
            </svg>
          </button>
        </form>
        <p className="assistente-aviso">
          Respostas geradas por IA (Google Gemini). Não envie dados pessoais como CPF, senhas ou cartão.
        </p>
      </section>
    </>
  );
}

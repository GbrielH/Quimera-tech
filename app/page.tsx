"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useMemo, useState } from "react";
import Assistente from "./assistente";
import mascoteComemorando from "./assets/mascote/comemorando.webp";
import mascotePensando from "./assets/mascote/pensando.webp";
import { ASSISTENTE_URL } from "./assistente-config";
import emblem from "./assets/quimera-emblem.png";
import finflowCover from "./assets/projetos/finflow.webp";
import insumaCover from "./assets/projetos/insuma.webp";
import nexoraCover from "./assets/projetos/nexora.webp";
import obsidianCover from "./assets/projetos/obsidian.webp";
import agroCover from "./assets/projetos/agro.webp";
import droppedCover from "./assets/projetos/dropped.webp";
import finflowIcon from "./assets/apps/finflow-icon.webp";
import finflowMascot from "./assets/apps/finflow-mascote.webp";
import insumaIcon from "./assets/apps/insuma-icon.webp";
import insumaMascot from "./assets/apps/insuma-mascote.webp";
import nexoraIcon from "./assets/apps/nexora-icon.webp";
import nexoraMascot from "./assets/apps/nexora-mascote.webp";

const whatsappUrl =
  "https://wa.me/5511949347449?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Quimera%20Tech%20e%20quero%20conversar%20sobre%20um%20projeto.";

const services = [
  {
    id: "sistemas",
    number: "01",
    title: "Sistemas sob medida",
    text: "Painéis, cadastros, estoque, custos e relatórios do jeito que a sua operação funciona, para aposentar a planilha.",
    tags: ["Painéis", "Permissões", "Relatórios"],
  },
  {
    id: "apps",
    number: "02",
    title: "Aplicativos",
    text: "Apps Android e iOS ligados ao seu sistema: a mesma conta e os mesmos dados no celular, com atualização automática.",
    tags: ["Android", "iOS", "Web + app"],
  },
  {
    id: "sites",
    number: "03",
    title: "Sites profissionais",
    text: "Rápidos, bonitos no celular e pensados para transformar visita em contato.",
    tags: ["Responsivo", "SEO"],
  },
  {
    id: "lojas",
    number: "04",
    title: "Catálogos e lojas",
    text: "Catálogo com busca, orçamento na hora e pedido direto no WhatsApp.",
    tags: ["Catálogo", "WhatsApp"],
  },
  {
    id: "landing",
    number: "05",
    title: "Landing pages",
    text: "Uma página, um objetivo: campanhas e lançamentos que captam clientes.",
    tags: ["Campanhas", "Leads"],
  },
  {
    id: "suporte",
    number: "06",
    title: "Suporte e evolução",
    text: "Depois do lançamento, o projeto continua: melhorias, novas funções, hospedagem e domínio cuidados por quem construiu.",
    tags: ["Melhorias", "Hospedagem", "Segurança"],
  },
];

const projects = [
  {
    id: "insuma",
    group: "Sistemas",
    featured: true,
    type: "Sistema de gestão + app",
    title: "Insuma",
    href: "https://www.insumaapp.com.br/",
    url: "insumaapp.com.br",
    image: insumaCover,
    accent: "#f5a623",
    status: "No ar",
    description:
      "Custo, compras e estoque para confecções. A partir das fichas técnicas e das compras reais, o Insuma calcula o custo de cada produto por tamanho.",
    highlights: [
      "Importação de notas fiscais por XML ou direto da SEFAZ",
      "Estoque de insumos e compras no mesmo fluxo",
      "Dedal, assistente de IA que responde sobre os dados da empresa",
      "Ajudante para Windows que busca as notas na SEFAZ",
    ],
    stack: ["Java + Spring Boot", "React", "PostgreSQL", "IA"],
    platforms: ["Web", "Android", "iOS", "Windows"],
    app: {
      icon: insumaIcon,
      mascot: insumaMascot,
      background: "linear-gradient(170deg, #143351 0%, #0c2339 70%)",
      color: "#ffab16",
      label: "Android e iOS",
      caption: "Painel, estoque, produção e custos no celular, no Android e no iPhone",
    },
  },
  {
    id: "finflow",
    group: "Apps",
    featured: true,
    type: "Finanças · site + app",
    title: "FinFlow 2.0",
    href: "https://finflow-mauve-chi.vercel.app/",
    url: "finflow-mauve-chi.vercel.app",
    image: finflowCover,
    accent: "#34d399",
    status: "No ar",
    description:
      "Controle financeiro pessoal e compartilhado, no site e no aplicativo, com os dados sincronizados entre os dois.",
    highlights: [
      "Fluxo de caixa com entradas, saídas e saldo em um só painel",
      "Objetivos e metas acompanhados no seu ritmo",
      "Cartões e relatórios para decidir com clareza",
      "Assistência por IA",
    ],
    stack: ["Site + aplicativo", "Login com Google", "IA"],
    platforms: ["Web", "Android"],
    app: {
      icon: finflowIcon,
      mascot: finflowMascot,
      background: "linear-gradient(170deg, #286771 0%, #0a2b32 70%)",
      color: "#6fcb84",
      label: "App Android",
      caption: "Contas, objetivos e cartões com proteção por biometria",
    },
  },
  {
    id: "nexora",
    group: "Apps",
    featured: true,
    type: "Produtividade · site + app",
    title: "Nexora",
    href: "https://nexora-app-br.vercel.app/",
    url: "nexora-app-br.vercel.app",
    image: nexoraCover,
    accent: "#39c8f5",
    status: "Em evolução",
    description:
      "Central de produtividade pessoal: tarefas, metas, hábitos e tempo focado reunidos para transformar a rotina em progresso mensurável.",
    highlights: [
      "Tarefas, metas e hábitos no mesmo fluxo",
      "Registro do tempo focado, com contexto",
      "Indicadores claros de evolução",
      "Nexa, a mascote que acompanha a rotina",
    ],
    stack: ["Next.js", "TypeScript", "Supabase"],
    platforms: ["Web", "Android"],
    app: {
      icon: nexoraIcon,
      mascot: nexoraMascot,
      background: "radial-gradient(circle at 50% 30%, #1b2a3e 0%, #0b1018 70%)",
      color: "#39c8f5",
      label: "App Android",
      caption: "Tarefas, hábitos e tempo focado na palma da mão",
    },
  },
  {
    id: "dropped",
    group: "Sites",
    featured: true,
    type: "Camisetas personalizadas · site",
    title: "Dropped",
    href: "https://gbrielh.github.io/DROPPED/",
    url: "gbrielh.github.io/DROPPED",
    image: droppedCover,
    accent: "#facc15",
    status: "No ar",
    description:
      "Site de camisetas personalizadas: o drop do dia, um catálogo com mais de 1.200 artes e a sacola de pedidos enviada direto pelo WhatsApp.",
    highlights: [
      "Catálogo com busca e categorias, como Feras e E-sports",
      "Personalização com nome e número na camisa",
      "Sacola de pedidos enviada pelo WhatsApp",
      "Abertura animada com a logo da marca",
    ],
    stack: ["Site estático", "Catálogo", "WhatsApp"],
    platforms: ["Web"],
    app: null,
  },
  {
    id: "obsidian",
    group: "Sites",
    featured: false,
    type: "Site + catálogo",
    title: "Obsidian",
    href: "https://gbrielh.github.io/Obsidian/",
    url: "gbrielh.github.io/Obsidian",
    image: obsidianCover,
    accent: "#e5e7eb",
    status: "No ar",
    description:
      "Site de uniformes personalizados com catálogo de mais de mil modelos, tabela de preços e simulador de orçamento.",
    highlights: [
      "Catálogo com mais de 1.200 modelos e busca",
      "Simulador de orçamento a partir da tabela de preços",
      "Pedidos direto pelo WhatsApp",
      "Abertura animada com a logo se montando",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    platforms: ["Web"],
    app: null,
  },
  {
    id: "agro",
    group: "Sites",
    featured: false,
    type: "Site + coleções",
    title: "Agro & Pesca Brasil",
    href: "https://agroepescabrasil.com/",
    url: "agroepescabrasil.com",
    image: agroCover,
    accent: "#f2b705",
    status: "No ar",
    description:
      "Site da marca de camisetas agro e pesca personalizadas, com coleções, história da marca e atendimento direto.",
    highlights: [
      "Coleções de camisetas agro e pesca personalizadas",
      "Diferenciais do produto em destaque, como proteção UV 50+",
      "Atendimento direto pelo WhatsApp e pelo Instagram",
      "Domínio próprio e visual com a identidade da marca",
    ],
    stack: ["Site institucional", "Coleções", "Domínio próprio"],
    platforms: ["Web"],
    app: null,
  },
];

// Os destaques aparecem grandes; os demais vão para a grade "Outros projetos".
const destaques = projects.filter((p) => p.featured);

function ProjetosMais() {
  const [grupo, setGrupo] = useState("Todos");
  const outros = projects.filter((p) => !p.featured);
  if (outros.length === 0) return null;
  const grupos = ["Todos", ...Array.from(new Set(outros.map((p) => p.group)))];
  const lista = grupo === "Todos" ? outros : outros.filter((p) => p.group === grupo);

  return (
    <div className="more-projects" data-reveal>
      <div className="more-head">
        <h3>Outros projetos</h3>
        <div className="more-filters" role="group" aria-label="Filtrar projetos">
          {grupos.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={grupo === g}
              className={grupo === g ? "is-active" : ""}
              onClick={() => setGrupo(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
      <div className="more-grid">
        {lista.map((p) => (
          <a
            key={p.id}
            className="more-card"
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ "--accent": p.accent } as React.CSSProperties}
          >
            <span className="more-type">{p.type}</span>
            <strong>{p.title}</strong>
            <span className="more-platforms">{p.platforms.join(" · ")}</span>
            <span className="more-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

const faqs = [
  {
    question: "Quanto custa desenvolver um site?",
    answer:
      "O valor depende do tamanho, das funcionalidades e do prazo. Após uma conversa rápida, você recebe uma proposta clara e adequada ao seu projeto.",
  },
  {
    question: "Em quanto tempo o site fica pronto?",
    answer:
      "Projetos mais objetivos podem ser entregues em poucos dias. Sites e sistemas maiores recebem um cronograma por etapas antes do início.",
  },
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. Todos os projetos são desenvolvidos para celular, tablet e computador, com atenção especial à velocidade e facilidade de navegação.",
  },
  {
    question: "Vocês também cuidam da hospedagem e do domínio?",
    answer:
      "Sim. A Quimera Tech pode orientar ou cuidar da configuração de domínio, hospedagem, publicação e atualizações do projeto.",
  },
  {
    question: "Posso solicitar alterações depois da entrega?",
    answer:
      "Sim. Você pode contratar melhorias pontuais ou um acompanhamento contínuo para manter o projeto atualizado.",
  },
];

function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % destaques.length),
      4200,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const project = destaques[active];

  return (
    <div
      className="hero-showcase"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="hero-glow" style={{ background: project.accent }} />
      <a
        className="hero-browser"
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ${project.title} em uma nova aba`}
      >
        <div className="showcase-bar" aria-hidden="true">
          <span style={{ background: project.accent }} />
          <span />
          <span />
          <em>{project.url}</em>
        </div>
        <div className="hero-screens">
          {destaques.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt={index === active ? `Tela do ${item.title}` : ""}
              className={index === active ? "is-active" : ""}
              width={1440}
              height={900}
              decoding="async"
            />
          ))}
        </div>
      </a>

      <div className={project.app ? "hero-phone" : "hero-phone is-hidden"} aria-hidden="true">
        {destaques.map((item, index) =>
          item.app ? (
            <div
              key={item.id}
              className={index === active ? "hero-phone-screen is-active" : "hero-phone-screen"}
              style={{ background: item.app.background }}
            >
              <span className="phone-notch" />
              <img className="phone-icon" src={item.app.icon} alt="" width={192} height={192} />
              <strong>{item.title.replace(" 2.0", "")}</strong>
              <small style={{ color: item.app.color }}>{item.app.label}</small>
              <img className="phone-mascot" src={item.app.mascot} alt="" />
            </div>
          ) : null,
        )}
      </div>

      <div className="hero-tag">
        <span className="hero-tag-dot" style={{ background: project.accent }} />
        <div>
          <strong>{project.title}</strong>
          <small>{project.type}</small>
        </div>
      </div>

      <div className="hero-tabs" role="tablist" aria-label="Projetos em destaque">
        {destaques.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            className={index === active ? "is-active" : ""}
            onClick={() => setActive(index)}
          >
            {item.title.replace(" 2.0", "").replace(" Brasil", "")}
            <i />
          </button>
        ))}
      </div>
    </div>
  );
}

function ServiceVisual({ id }: { id: string }) {
  switch (id) {
    case "sistemas":
      return (
        <div className="v-dash">
          <div className="v-dash-side">
            <img src={emblem} alt="" />
            <i className="on" />
            <i />
            <i />
            <i />
          </div>
          <div className="v-dash-main">
            <div className="v-dash-kpis">
              <span><b /> <i /></span>
              <span><b /> <i /></span>
              <span><b /> <i /></span>
            </div>
            <div className="v-dash-chart">
              {[38, 52, 45, 66, 58, 74, 62, 88, 80, 96].map((h, i) => (
                <i key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />
              ))}
            </div>
            <div className="v-dash-rows">
              <span /><span /><span />
            </div>
          </div>
        </div>
      );
    case "apps":
      return (
        <div className="v-phone">
          <span className="v-phone-notch" />
          <div className="v-phone-icons">
            <img src={insumaIcon} alt="" />
            <img src={finflowIcon} alt="" />
            <img src={nexoraIcon} alt="" />
            <i /><i /><i /><i /><i />
          </div>
          <div className="v-phone-toast">
            <img src={emblem} alt="" />
            <span>
              <b>Atualização instalada</b>
              Nova versão já disponível
            </span>
          </div>
        </div>
      );
    case "sites":
      return (
        <div className="v-site">
          <div className="v-site-bar"><i /><i /><i /></div>
          <div className="v-site-hero">
            <b /><b className="short" />
            <span className="v-site-btn" />
          </div>
          <div className="v-site-cards"><i /><i /><i /></div>
          <svg className="v-cursor" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-2 6Z" /></svg>
        </div>
      );
    case "lojas":
      return (
        <div className="v-shop">
          <div className="v-shop-grid">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <div className="v-shop-bubble">
            <svg viewBox="0 0 24 24"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.2Z" /></svg>
            Pedido enviado
          </div>
        </div>
      );
    case "landing":
      return (
        <svg className="v-line" viewBox="0 0 300 130" preserveAspectRatio="none">
          <defs>
            <linearGradient id="v-line-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#e30613" stopOpacity=".35" />
              <stop offset="1" stopColor="#e30613" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="v-line-area" d="M0 118 L40 104 L80 108 L120 84 L160 88 L200 58 L240 50 L300 14 L300 130 L0 130Z" fill="url(#v-line-fill)" />
          <path className="v-line-path" pathLength={1} d="M0 118 L40 104 L80 108 L120 84 L160 88 L200 58 L240 50 L300 14" />
          <circle className="v-line-dot" cx="300" cy="14" r="5" />
        </svg>
      );
    default:
      return (
        <div className="v-versions">
          {["v1.0", "v1.1", "v1.2", "v2.0"].map((version, i) => (
            <span key={version} style={{ "--i": i } as React.CSSProperties}>
              <i>✓</i>
              {version}
            </span>
          ))}
        </div>
      );
  }
}

function BenefitIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    palette: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.3-1-1.7-1-2.8 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.5 17 3 12 3Z" />
        <circle cx="7.5" cy="11" r="1.2" />
        <circle cx="10.5" cy="7.2" r="1.2" />
        <circle cx="15.5" cy="7.8" r="1.2" />
      </>
    ),
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7Z" />,
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5Z" />
        <path d="m3 13 9 5 9-5" />
      </>
    ),
    chat: (
      <>
        <path d="M4 5h16v11H9l-5 4Z" />
        <path d="M8 9.5h8M8 12.5h5" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {paths[name]}
      </g>
    </svg>
  );
}

function PlatformIcon({ name }: { name: string }) {
  if (name === "Android") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 10.5v6a1.5 1.5 0 0 0 1.5 1.5H9v2.5a1 1 0 0 0 2 0V18h2v2.5a1 1 0 0 0 2 0V18h.5a1.5 1.5 0 0 0 1.5-1.5v-6Zm-2.5 0a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0-1-1Zm15 0a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0-1-1ZM15.6 4.6l1-1.6a.4.4 0 0 0-.7-.4l-1 1.6A6.4 6.4 0 0 0 12 3.6c-1 0-2 .2-2.9.6l-1-1.6a.4.4 0 1 0-.7.4l1 1.6A5 5 0 0 0 7 9.5h10a5 5 0 0 0-1.4-4.9ZM10 7.6a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Zm4 0a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" fill="currentColor" />
      </svg>
    );
  }
  if (name === "iOS") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5a4.3 4.3 0 0 0-3.4-1.8c-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8a4.5 4.5 0 0 0-3.8 2.3c-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.3 2.9 2.3 1.1-.1 1.6-.8 3-.8s1.8.8 3 .7c1.2 0 2-1.1 2.8-2.2a9.6 9.6 0 0 0 1.2-2.6 3.9 3.9 0 0 1-2.4-3.6ZM14.2 5.8a4 4 0 0 0 .9-2.9 4.1 4.1 0 0 0-2.7 1.4 3.8 3.8 0 0 0-1 2.8 3.4 3.4 0 0 0 2.8-1.3Z" fill="currentColor" />
      </svg>
    );
  }
  if (name === "Windows") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 5.5 10.5 4.4v7.1H3Zm8.5-1.2L21 3v8.5h-9.5ZM3 12.5h7.5v7.1L3 18.5Zm8.5 0H21V21l-9.5-1.3Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
      </g>
    </svg>
  );
}

function handleTilt(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  target.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
  target.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
  target.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
  target.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
}

function resetTilt(event: React.PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  target.style.setProperty("--rx", "0deg");
  target.style.setProperty("--ry", "0deg");
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header?.classList.toggle("is-scrolled", window.scrollY > 24);
      bar?.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        ".bento-card, .process-grid li, .benefits-list article",
      );
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="topbar">
        <span className="status-dot" aria-hidden="true" />
        Agenda aberta para novos projetos
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          Solicitar orçamento <span aria-hidden="true">↗</span>
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Quimera Tech - início">
          <span className="brand-mark">
            <img src={emblem} alt="" />
          </span>
          <span>
            QUIMERA
            <small>TECH</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav is-open" : "nav"} aria-label="Principal">
          <a href="#servicos" onClick={closeMenu}>
            Serviços
          </a>
          <a href="#projetos" onClick={closeMenu}>
            Projetos
          </a>
          <a href="#processo" onClick={closeMenu}>
            Como funciona
          </a>
          <a href="#duvidas" onClick={closeMenu}>
            Dúvidas
          </a>
          <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            Falar sobre um projeto
          </a>
        </nav>

        <button
          className={menuOpen ? "menu-button is-open" : "menu-button"}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="hero-copy" data-reveal>
          <div className="eyebrow">
            <span>Desenvolvimento digital sob medida</span>
          </div>
          <h1>
            Tecnologia que coloca sua empresa no{" "}
            <span className="text-accent">próximo nível.</span>
          </h1>
          <p className="hero-lead">
            Criamos sites, sistemas e aplicativos sob medida para
            transformar boas ideias em negócios mais fortes.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              Começar meu projeto
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#projetos">
              Ver projetos
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-proof" aria-label="Diferenciais">
            <div>
              <strong>Web + app</strong>
              <span>a mesma conta nos dois</span>
            </div>
            <div>
              <strong>Sob medida</strong>
              <span>feito do zero para você</span>
            </div>
            <div>
              <strong>Direto</strong>
              <span>com quem desenvolve</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" data-reveal>
          <HeroShowcase />
        </div>
      </section>

      <div className="client-strip" aria-label="Tipos de negócio atendidos">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <div className="marquee-track" key={copy} aria-hidden={copy === 1}>
              {[
                "NEGÓCIOS LOCAIS",
                "SISTEMAS DE GESTÃO",
                "PRESTADORES DE SERVIÇO",
                "APLICATIVOS",
                "INDÚSTRIAS",
                "CATÁLOGOS ONLINE",
                "LOJAS",
                "NOVAS IDEIAS",
              ].map((label) => (
                <React.Fragment key={label}>
                  <span>{label}</span>
                  <i>×</i>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section section-shell" id="servicos">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">O QUE FAZEMOS</span>
            <h2>
              Do site ao app, <span className="text-accent">no jeito</span> do
              seu negócio.
            </h2>
          </div>
          <p>
            Cada projeto nasce do zero, com design próprio e código pensado
            para crescer junto com a sua empresa.
          </p>
        </div>

        <div className="bento">
          {services.map((service) => (
            <article
              className={`bento-card bento-${service.id}`}
              key={service.id}
              data-reveal
            >
              <div className="bento-visual" aria-hidden="true">
                <ServiceVisual id={service.id} />
              </div>
              <div className="bento-body">
                <span className="bento-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="tag-list">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="results-section">
        <div className="section-shell results-grid">
          <div className="results-copy" data-reveal>
            <span className="section-kicker">POR QUE A QUIMERA</span>
            <h2>Bonito por fora. Estratégico por dentro.</h2>
            <p>
              Um bom projeto digital precisa impressionar, funcionar com
              fluidez e deixar claro por que o cliente deve escolher sua
              empresa.
            </p>
            <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">
              Conversar sobre minha ideia <span>↗</span>
            </a>
          </div>

          <div className="benefits-list">
            {[
              [
                "palette",
                "Design que valoriza sua marca",
                "Identidade própria em cada detalhe, para a sua empresa não parecer mais uma.",
              ],
              [
                "bolt",
                "Rápido em qualquer tela",
                "Navegação fluida no celular, no tablet e no computador, sem nada saindo da tela.",
              ],
              [
                "layers",
                "Pronto para crescer",
                "Código organizado e espaço para novas funções quando o negócio evoluir.",
              ],
              [
                "chat",
                "Direto com quem faz",
                "Você fala com quem desenvolve e acompanha cada etapa, sem intermediários.",
              ],
            ].map(([icon, title, text]) => (
              <article key={title} data-reveal>
                <span className="benefit-icon">
                  <BenefitIcon name={icon} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-shell" id="projetos">
        <div className="section-heading projects-heading" data-reveal>
          <div>
            <span className="section-kicker">PROJETOS</span>
            <h2>
              Sistemas, apps e sites <span className="text-accent">rodando de verdade.</span>
            </h2>
          </div>
          <p>
            Do sistema de gestão ao app no celular: produtos reais, em uso,
            feitos do zero com identidade própria.
          </p>
        </div>

        <dl className="portfolio-stats" data-reveal>
          <div>
            <dt>Mesma conta</dt>
            <dd>use o site e o celular com os mesmos dados</dd>
          </div>
          <div>
            <dt>Atualização sozinha</dt>
            <dd>o app se atualiza ao abrir, sem baixar de novo</dd>
          </div>
          <div>
            <dt>Você testa antes</dt>
            <dd>versões navegáveis para aprovar cada etapa</dd>
          </div>
          <div>
            <dt>Suporte depois</dt>
            <dd>melhorias e hospedagem depois do lançamento</dd>
          </div>
        </dl>

        <div className="showcase">
          {destaques.map((project, index) => (
            <article
              className={project.app ? "showcase-item has-app" : "showcase-item"}
              key={project.id}
              style={{ "--accent": project.accent } as React.CSSProperties}
              data-reveal
            >
              <a
                className="showcase-media"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir ${project.title} em uma nova aba`}
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
              >
                <div className="showcase-frame">
                  <div className="showcase-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <em>{project.url}</em>
                  </div>
                  <img
                    src={project.image}
                    alt={`Tela do ${project.title} no navegador`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {project.app && (
                  <div
                    className="showcase-phone"
                    style={{ background: project.app.background }}
                    aria-hidden="true"
                  >
                    <span className="phone-notch" />
                    <img
                      className="phone-icon"
                      src={project.app.icon}
                      alt=""
                      width={192}
                      height={192}
                      loading="lazy"
                    />
                    <strong>{project.title.replace(" 2.0", "")}</strong>
                    <small style={{ color: project.app.color }}>{project.app.label}</small>
                    <img
                      className="phone-mascot"
                      src={project.app.mascot}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                )}

                <span className="showcase-open">
                  Abrir projeto <span aria-hidden="true">↗</span>
                </span>
              </a>

              <div className="showcase-info">
                <div className="showcase-meta">
                  <span className="showcase-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="showcase-type">{project.type}</span>
                  <span
                    className={
                      project.status === "No ar"
                        ? "showcase-status"
                        : "showcase-status is-building"
                    }
                  >
                    <i aria-hidden="true" />
                    {project.status}
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="platforms" aria-label="Plataformas">
                  {project.platforms.map((platform) => (
                    <span key={platform} className="platform">
                      <PlatformIcon name={platform} />
                      {platform === "Windows" ? "Ajudante Windows" : platform}
                    </span>
                  ))}
                </div>

                {project.app && (
                  <p className="app-note">
                    <img src={project.app.icon} alt="" width={28} height={28} />
                    <span>
                      <b>Tem app.</b> {project.app.caption}.
                    </span>
                  </p>
                )}

                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="project-chips">
                  {project.stack.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
                <a
                  className="text-link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver {project.title} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <ProjetosMais />

        <div className="next-project" data-reveal>
          <div>
            <span className="section-kicker">SEU PROJETO</span>
            <h3>Tem uma ideia de sistema, app ou site?</h3>
            <p>
              Conte o que você precisa. Você recebe um caminho claro, com prazo
              e investimento, antes de qualquer linha de código.
            </p>
          </div>
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
            Conversar no WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <img className="mascote-proximo" src={mascoteComemorando} alt="" loading="lazy" />
        </div>
      </section>

      <section className="process-section section" id="processo">
        <div className="section-shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-kicker">PROCESSO</span>
              <h2>Do primeiro contato ao projeto no ar.</h2>
            </div>
            <p>
              Um processo simples, transparente e organizado para você saber o
              que acontece em cada etapa.
            </p>
          </div>

          <ol className="process-grid" data-reveal>
            {[
              [
                "01",
                "Conversa e diagnóstico",
                "Entendemos seu negócio, seu público e o resultado que você quer alcançar.",
              ],
              [
                "02",
                "Proposta clara",
                "Estrutura, prazo e investimento definidos antes de começar.",
              ],
              [
                "03",
                "Design e desenvolvimento",
                "Você acompanha e testa versões navegáveis durante o processo.",
              ],
              [
                "04",
                "Lançamento e evolução",
                "Publicamos, orientamos o uso e seguimos juntos nas melhorias.",
              ],
            ].map(([number, title, text], index) => (
              <li key={number} style={{ "--step": index } as React.CSSProperties}>
                <span className="process-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section faq-section section-shell" id="duvidas">
        <div className="faq-intro" data-reveal>
          <span className="section-kicker">DÚVIDAS FREQUENTES</span>
          <h2>Antes de começar, vale saber.</h2>
          <p>
            Não encontrou sua dúvida? Chame no WhatsApp e receba uma resposta
            direta.
          </p>
          <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">
            Tirar uma dúvida <span>↗</span>
          </a>
          <img className="mascote-faq" src={mascotePensando} alt="" loading="lazy" />
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} data-reveal>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {faq.question}
                <i aria-hidden="true">+</i>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-orb" />
        <div className="section-shell cta-content" data-reveal>
          <span className="section-kicker">VAMOS COMEÇAR?</span>
          <h2>
            Sua ideia merece sair do papel{" "}
            <span className="text-accent">do jeito certo.</span>
          </h2>
          <p>
            Conte o que você precisa e receba uma orientação inicial sem
            compromisso.
          </p>
          <div className="cta-actions">
            <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              Falar no WhatsApp <span>↗</span>
            </a>
            <a className="button button-secondary" href="mailto:quimera.techy@gmail.com">
              Enviar um e-mail
            </a>
          </div>
          <div className="contact-row">
            <a href="tel:+5511949347449">11 94934-7449</a>
            <span>•</span>
            <a href="mailto:quimera.techy@gmail.com">quimera.techy@gmail.com</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="section-shell footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#inicio" aria-label="Quimera Tech - início">
              <span className="brand-mark">
                <img src={emblem} alt="" />
              </span>
              <span>
                QUIMERA
                <small>TECH</small>
              </span>
            </a>
            <p>Tecnologia que conecta. Soluções que transformam.</p>
          </div>
          <div>
            <strong>Navegação</strong>
            <a href="#servicos">Serviços</a>
            <a href="#projetos">Projetos</a>
            <a href="#processo">Como funciona</a>
            <a href="#duvidas">Dúvidas</a>
          </div>
          <div>
            <strong>Contato</strong>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="mailto:quimera.techy@gmail.com">E-mail</a>
          </div>
          <div>
            <strong>Serviços</strong>
            <a href="#servicos">Sites profissionais</a>
            <a href="#servicos">Aplicativos</a>
            <a href="#servicos">Sistemas sob medida</a>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {currentYear} Quimera Tech. Todos os direitos reservados.</span>
          <span>Feito com estratégia, design e código.</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Quimera Tech no WhatsApp"
      >
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24" role="img">
            <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.2Z" />
            <path d="M8.1 7.4c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.5l.8 1.9c.1.3.1.5-.1.7l-.6.8c-.2.2-.1.4 0 .6.7 1.2 1.6 2.1 2.8 2.7.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l2 .9c.3.1.5.3.5.5 0 .2-.1 1.2-.6 1.8-.5.6-1.4.9-2.2.9-.6 0-1.4-.2-2.4-.6a10.7 10.7 0 0 1-5.5-5c-.5-1-.7-1.8-.7-2.4 0-.6.2-1.2.6-1.6.2-.2.4-.4.6-.4Z" />
          </svg>
        </span>
        <i>WhatsApp</i>
      </a>
      {ASSISTENTE_URL && <Assistente url={ASSISTENTE_URL} />}
    </main>
  );
}

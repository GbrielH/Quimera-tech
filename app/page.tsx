"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useMemo, useState } from "react";
import emblem from "./assets/quimera-emblem.png";
import finflowCover from "./assets/projetos/finflow.webp";
import insumaCover from "./assets/projetos/insuma.webp";
import nexoraCover from "./assets/projetos/nexora.webp";
import obsidianCover from "./assets/projetos/obsidian.webp";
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
    number: "01",
    title: "Sites profissionais",
    text: "Sites institucionais modernos, rápidos e pensados para transformar visitas em oportunidades.",
    tags: ["Responsivo", "SEO", "Alta performance"],
  },
  {
    number: "02",
    title: "Landing pages",
    text: "Páginas focadas em campanhas, lançamentos e captação de clientes com uma comunicação objetiva.",
    tags: ["Conversão", "Campanhas", "Leads"],
  },
  {
    number: "03",
    title: "Lojas e catálogos online",
    text: "Catálogos com busca, simulador de orçamento e pedido direto no WhatsApp, fáceis de usar em qualquer tela.",
    tags: ["Catálogo", "Orçamento", "WhatsApp"],
  },
  {
    number: "04",
    title: "Sistemas sob medida",
    text: "Ferramentas digitais para organizar processos, centralizar informações e ganhar produtividade.",
    tags: ["Dashboards", "Automação", "Gestão"],
  },
  {
    number: "05",
    title: "Aplicativos",
    text: "Apps Android ligados ao seu sistema web: a mesma conta e os mesmos dados no celular, com atualização automática.",
    tags: ["Android", "Web + app", "Atualização automática"],
  },
  {
    number: "06",
    title: "Suporte e evolução",
    text: "Manutenção, melhorias e acompanhamento para seu projeto continuar seguro e atualizado.",
    tags: ["Suporte", "Melhorias", "Segurança"],
  },
];

const projects = [
  {
    id: "insuma",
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
    platforms: ["Web", "Android", "Windows"],
    app: {
      icon: insumaIcon,
      mascot: insumaMascot,
      background: "linear-gradient(170deg, #143351 0%, #0c2339 70%)",
      color: "#ffab16",
      caption: "Painel, estoque, produção e custos no celular",
    },
  },
  {
    id: "finflow",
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
      caption: "Contas, objetivos e cartões com proteção por biometria",
    },
  },
  {
    id: "nexora",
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
      caption: "Tarefas, hábitos e tempo focado na palma da mão",
    },
  },
  {
    id: "obsidian",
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
];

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

function PlatformIcon({ name }: { name: string }) {
  if (name === "Android") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 10.5v6a1.5 1.5 0 0 0 1.5 1.5H9v2.5a1 1 0 0 0 2 0V18h2v2.5a1 1 0 0 0 2 0V18h.5a1.5 1.5 0 0 0 1.5-1.5v-6Zm-2.5 0a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0-1-1Zm15 0a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0-1-1ZM15.6 4.6l1-1.6a.4.4 0 0 0-.7-.4l-1 1.6A6.4 6.4 0 0 0 12 3.6c-1 0-2 .2-2.9.6l-1-1.6a.4.4 0 1 0-.7.4l1 1.6A5 5 0 0 0 7 9.5h10a5 5 0 0 0-1.4-4.9ZM10 7.6a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Zm4 0a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" fill="currentColor" />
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
        ".service-card, .process-grid article, .benefits-list article",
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
              <strong>100%</strong>
              <span>Responsivo</span>
            </div>
            <div>
              <strong>SEO</strong>
              <span>Estrutura otimizada</span>
            </div>
            <div>
              <strong>Direto</strong>
              <span>Com o desenvolvedor</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" data-reveal>
          <div className="red-glow" />
          <div className="code-lines" aria-hidden="true">
            <span>01</span>
            <span>DESIGN</span>
            <span>CODE</span>
            <span>RESULT</span>
          </div>
          <div className="browser-card">
            <div className="browser-top">
              <div className="browser-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="browser-address">quimeratech.dev</div>
              <span className="browser-lock">◆</span>
            </div>
            <div className="browser-body">
              <div className="mock-sidebar">
                <img src={emblem} alt="" />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="mock-content">
                <span className="mock-label">VISÃO GERAL</span>
                <h3>Soluções que geram movimento.</h3>
                <div className="metric-row">
                  <div>
                    <span>Performance</span>
                    <strong>98</strong>
                    <small>+12%</small>
                  </div>
                  <div>
                    <span>Conversão</span>
                    <strong>4.8x</strong>
                    <small>em foco</small>
                  </div>
                </div>
                <div className="chart-card">
                  <span>EVOLUÇÃO DIGITAL</span>
                  <div className="chart-bars">
                    {[34, 48, 42, 68, 58, 82, 94].map((height, index) => (
                      <i key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="phone-card" aria-hidden="true">
            <div className="phone-speaker" />
            <img src={emblem} alt="" />
            <span>QUIMERA TECH</span>
            <strong>Seu negócio, mais digital.</strong>
            <i />
            <i />
          </div>
          <div className="floating-tag">
            <span className="tag-icon">&lt;/&gt;</span>
            <div>
              <strong>Projeto exclusivo</strong>
              <small>Do código ao resultado</small>
            </div>
          </div>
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
            <h2>Soluções digitais para objetivos reais.</h2>
          </div>
          <p>
            Estratégia, design e tecnologia trabalhando juntos para criar uma
            presença digital que transmite confiança e ajuda sua empresa a
            crescer.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number} data-reveal>
              <div className="service-number">{service.number}</div>
              <div className="service-symbol" aria-hidden="true">
                {service.number === "01"
                  ? "▰"
                  : service.number === "02"
                    ? "↗"
                    : service.number === "03"
                      ? "◇"
                      : service.number === "04"
                        ? "{ }"
                        : service.number === "05"
                          ? "◫"
                          : "∞"}
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <div className="tag-list">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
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
                "01",
                "Design que valoriza sua marca",
                "Cada detalhe é pensado para transmitir profissionalismo e diferenciar sua empresa.",
              ],
              [
                "02",
                "Experiência rápida e responsiva",
                "Navegação fluida no celular, tablet e computador, sem informações saindo da tela.",
              ],
              [
                "03",
                "Estrutura pronta para crescer",
                "Código organizado, boas práticas e espaço para novas funções quando o negócio evoluir.",
              ],
              [
                "04",
                "Atendimento próximo",
                "Você acompanha as etapas e fala diretamente com quem está desenvolvendo seu projeto.",
              ],
            ].map(([number, title, text]) => (
              <article key={number} data-reveal>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-shell" id="projetos">
        <div className="section-heading projects-heading" data-reveal>
          <div>
            <span className="section-kicker">PROJETOS</span>
            <h2>Sistemas, apps e sites que já estão rodando.</h2>
          </div>
          <p>
            Do sistema de gestão ao app no celular: produtos reais, em uso,
            feitos do zero com identidade própria.
          </p>
        </div>

        <dl className="portfolio-stats" data-reveal>
          <div>
            <dt>4</dt>
            <dd>projetos publicados</dd>
          </div>
          <div>
            <dt>3</dt>
            <dd>aplicativos Android</dd>
          </div>
          <div>
            <dt>Web + app</dt>
            <dd>mesma conta e mesmos dados nos dois</dd>
          </div>
          <div>
            <dt>1.200+</dt>
            <dd>modelos no catálogo do Obsidian</dd>
          </div>
        </dl>

        <div className="showcase">
          {projects.map((project, index) => (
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
                    <small style={{ color: project.app.color }}>App Android</small>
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
        </div>
      </section>

      <section className="process-section section" id="processo">
        <div className="section-shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-kicker">PROCESSO</span>
              <h2>Do primeiro contato ao site no ar.</h2>
            </div>
            <p>
              Um processo simples, transparente e organizado para você saber o
              que acontece em cada etapa.
            </p>
          </div>

          <div className="process-grid">
            {[
              [
                "01",
                "Conversa e diagnóstico",
                "Entendemos seu negócio, seu público e o resultado que você deseja alcançar.",
              ],
              [
                "02",
                "Estratégia e proposta",
                "Definimos a melhor estrutura, o prazo e o investimento de forma clara.",
              ],
              [
                "03",
                "Design e desenvolvimento",
                "Sua identidade ganha forma em um projeto moderno, funcional e responsivo.",
              ],
              [
                "04",
                "Revisão e lançamento",
                "Ajustamos os detalhes, publicamos o projeto e orientamos os próximos passos.",
              ],
            ].map(([number, title, text]) => (
              <article key={number} data-reveal>
                <span className="process-number">{number}</span>
                <div className="process-line" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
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
            <a href="#servicos">Lojas virtuais</a>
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
    </main>
  );
}

# Quimera Tech

Site institucional da Quimera Tech, pronto para publicação no GitHub Pages.

## Abrir no computador

No terminal do VS Code, execute:

```bash
npm install
npm run dev:pages
```

Abra o endereço informado no terminal. Esse comando funciona no Windows,
PowerShell, macOS e Linux.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos deste projeto para a branch `main`.
3. No repositório, acesse **Settings > Pages**.
4. Em **Build and deployment > Source**, selecione **GitHub Actions**.
5. Aguarde a ação **Publicar no GitHub Pages** terminar.

Depois disso, cada atualização enviada para a branch `main` será publicada
automaticamente.

## Gerar os arquivos manualmente

```bash
npm run build:pages
```

O site pronto será criado na pasta `dist-pages`.

## Projetos do portfólio

Os projetos ficam na lista `projects` em `app/page.tsx` (Insuma, FinFlow 2.0,
Nexora, Obsidian e Agro & Pesca Brasil). A vitrine do topo e as abas usam a
mesma lista. Os que têm aplicativo mostram um celular com o ícone e o
mascote reais (em `app/assets/apps/`). As capas ficam em `app/assets/projetos/` (WebP, 1440×900)
e são empacotadas no build com nome único, então nunca ficam presas em cache.
Para trocar uma capa, substitua o arquivo mantendo o mesmo nome.

## Abertura animada

Na primeira visita de cada sessão, o emblema da Quimera se desenha, o nome
aparece letra por letra e a tela se abre ao meio revelando o site. Clique, Esc
ou Enter pulam a abertura, e ela não aparece para quem usa movimento reduzido.
A marcação e os estilos ficam em `pages-src/index.html`, o controle em
`pages-src/intro.ts` e as animações do restante do site em `app/motion.css`.

## Contato configurado

- WhatsApp: 11 94934-7449
- E-mail: quimera.techy@gmail.com

Essas informações podem ser alteradas em `app/page.tsx`.

## Selo “Site desenvolvido por Quimera Tech”

O próprio site possui uma seção chamada **Assinatura Quimera**. Após publicar,
clique em **Copiar código do selo**. O endereço correto do site e da logo será
incluído automaticamente no código para você colar no rodapé de outros sites.

## Assistente de IA

O chat do site fica em `app/assistente.tsx` e conversa com um servidor próprio
em `assistente/` (Cloudflare Worker com o Google Gemini, plano gratuito). O botão só aparece depois
que o endereço do Worker é colado em `app/assistente-config.ts`. Passo a passo
de publicação, regras e custos em `assistente/README.md`.

O mascote fica em `app/assets/mascote/` (seis poses com fundo transparente e o
rosto usado como avatar do chat).

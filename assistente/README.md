# Assistente de IA da Quimera Tech

Servidor do chat do site (Cloudflare Worker). O site manda a conversa para
`POST /chat`, o Worker chama a Claude API e devolve a resposta. A chave da API
fica guardada no Cloudflare e nunca vai para o navegador.

## O que o assistente sabe e o que ele não faz

- Tudo o que ele pode dizer está em `src/conhecimento.ts` (serviços, projetos,
  processo, dúvidas frequentes e os contatos oficiais). Para mudar algo, edite
  esse arquivo e publique de novo.
- Ele não informa preços nem prazos exatos, não inventa números ou clientes,
  não fala de pessoas da equipe, não pede dados pessoais e só fala da Quimera
  Tech. Para avançar, ele encaminha para o WhatsApp.
- Além das regras do prompt, `src/protecao.ts` remove da resposta qualquer
  e-mail, telefone, CPF, CNPJ ou cartão que não seja o WhatsApp
  (11) 94934-7449 ou o e-mail quimera.techy@gmail.com.
- Só aceita pedidos vindos dos endereços em `ALLOWED_ORIGINS`
  (`wrangler.toml`), no máximo 12 mensagens por minuto por visitante, até 600
  caracteres por mensagem, e o site limita cada conversa a 8 perguntas.

## Publicar (uma vez)

Pré-requisitos: conta no Cloudflare e uma chave da Claude API
(console.anthropic.com > API Keys).

No terminal, dentro desta pasta:

```bash
npm install
npx wrangler login
npx wrangler secret put ANTHROPIC_API_KEY
npm run deploy
```

O último comando mostra um endereço como
`https://quimera-assistente.SEU-USUARIO.workers.dev`. Cole esse endereço com
`/chat` no final em `app/assistente-config.ts` e publique o site. O botão do
assistente aparece a partir daí.

## Custos

O modelo está em `wrangler.toml` (`MODEL`). Com `claude-opus-5-5` as respostas
são as melhores; para gastar bem menos, troque por `claude-haiku-5-5` e rode
`npm run deploy`. Defina um limite de gasto mensal no console da Anthropic.

## Testes

```bash
npm test         # proteções (validação e filtro de contatos)
npm run typecheck
```

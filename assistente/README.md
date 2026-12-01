# Assistente de IA da Quimera Tech

Servidor do chat do site (Cloudflare Worker). O site manda a conversa para
`POST /chat`, o Worker chama o Google Gemini (plano gratuito) e devolve a
resposta. A chave do Gemini fica guardada no Cloudflare e nunca vai para o
navegador.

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

1. Crie a chave do Gemini em https://aistudio.google.com/apikey (gratuita).
2. No terminal, dentro desta pasta:

```bash
npm install
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npm run deploy
```

O último comando mostra um endereço como
`https://quimera-assistente.SEU-USUARIO.workers.dev`. Cole esse endereço com
`/chat` no final em `app/assistente-config.ts` e publique o site. O botão do
assistente aparece a partir daí.

## Plano gratuito do Gemini

- Não tem custo, mas tem cota por minuto e por dia, e os modelos gratuitos às
  vezes ficam sobrecarregados. Por isso `MODEL` em `wrangler.toml` é uma lista:
  se um modelo estiver ocupado ou sem cota, o assistente tenta o próximo. Se
  todos falharem, o chat indica o WhatsApp.
- No plano gratuito, o Google pode usar as conversas para melhorar os produtos
  dele. Por isso o chat avisa os visitantes para não enviarem dados pessoais.
  Para evitar esse uso, ative o faturamento no projeto do Google (plano pago).

## Testes

```bash
npm test         # proteções (validação e filtro de contatos)
npm run typecheck
```

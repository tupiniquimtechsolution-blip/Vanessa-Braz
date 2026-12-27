# Vanessa Braz — Beleza & Autoestima

Site independente (standalone) da Vanessa Braz, com vitrine, galeria, serviços e solicitação de agendamento **manual**.

## Escopo vigente — 23/12/2026

- O site funciona sem Sistema-SaaS-Geral, Supabase, login ou pagamentos.
- A solicitação coleta nome, serviço, data e horário de preferência no navegador e compõe uma mensagem para WhatsApp ou Instagram. O salão confirma a disponibilidade; não há reserva automática.
- O catálogo público é versionado em `src/lib/data.ts` e só recebe dados comerciais confirmados. Se vazio, o visitante informa o serviço desejado.
- A UI e a biblioteca de mídia da revisão visual do PR #8 são preservadas.
- Backend, Supabase, Auth, RLS, administração e integração Mercado Pago históricos permanecem no repositório, inativos no site público. Stripe e Vercel são opcionais e não configurados neste ciclo.
- Política de custo: zero custo adicional fixo, sem contratação nem ativação de serviços pagos.

## Stack e execução

React 18, TypeScript, Vite 6, Tailwind CSS 4 e React Router 6. Node >= 22.

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run test:security
npm run test:postgres
npm run build
```

Os testes do PostgreSQL usam banco descartável, nunca remoto de produção. O gate de CI mantém os testes históricos do backend.

## Hospedagem

Cloudflare Workers Static Assets: `wrangler.jsonc` serve `dist` e mantém o fallback SPA. A revisão de desenvolvimento não autoriza publicação.

- Branch histórica documentada de produção: `chatgpt/clandestine-layout-refresh`. Confirmar configuração real no painel Cloudflare antes de qualquer alteração.
- A branch de consolidação é isolada. Não executar `wrangler deploy`, alterar DNS ou realizar merge sem autorização.
- Nenhuma variável Supabase ou pagamento é necessária para o modo manual. `.env.example` documenta apenas configurações opcionais e legadas; nunca colocar segredos no bundle público.
- Rotas públicas: /, /servicos, /galeria, /agendar, /contato, /politica-de-privacidade e /termos. Rotas legadas de login/conta/admin redirecionam sem montar Auth.

## Decisões e continuidade

- [ADR 0004 — Standalone e agendamento manual](docs/adr/0004-standalone-manual-booking.md)
- [Checkpoint de consolidação](docs/handoffs/VANESSA-STANDALONE-20261223.md)
- [Issue #7 — RC de finalização](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/issues/7)
- [Issue #6 — gates históricos](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/issues/6)

As páginas legais continuam em revisão e a concordância com a publicação/uso das mídias, preços, horários e localização completa precisa ser confirmada. O aceite deste candidato depende de teste e revisão do proprietário.

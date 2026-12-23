# ADR 0004 — Vanessa Braz standalone, agendamento manual

- Data: 2026-12-23
- Status: ACEITA pelo proprietário nesta conversa; implementação candidata, não homologada.
- Base: `chatgpt/clandestine-layout-refresh` @ `6bf8a704c4dc95feff3667d3b0bbfeb3aee1fec3` (PR #8).
- Decisão substitui a orientação de integração obrigatória do salão ao SaaS Geral registrada em setembro de 2026, preservando histórico e sem tocar no monorepo.

## Decisão

Site próprio, com agendamento por solicitação manual (WhatsApp e Instagram). Não existe reserva transacional, confirmação automática, conta de cliente, armazenamento server-side da solicitação ou cobrança online. Formulário processa preferências em memória; o clique externo entrega a mensagem ao canal escolhido. O salão responde e confirma. Catálogo público usa exclusivamente dados confirmados versionados; ausência de dados mantém entrada livre e atendimento direto.

Cloudflare continua destino preferencial. Supabase, Stripe e Vercel só entram por necessidade real, validação de cota, segurança e autorização. A aplicação não consulta o Supabase nem monta seu AuthProvider no caminho público, mesmo com configuração legada. Não usar catálogo demo no site público.

## Preservação

O motor de agenda, RLS, migrations, Auth, componentes de cliente/admin e pagamentos históricos permanecem versionados e testados, mas não ativados. Não executar migrations, criar banco, configurar webhook, migrar dados ou alterar infraestrutura. Não reverter a curadoria visual do PR #8; não promover derivados de imagens sem validação visual e autorização de uso.

## Critérios de aceite

1. Usar revisão visual existente sem redesign e sem dependência operacional do SaaS.
2. Sem consulta a banco/autenticação/pagamento no fluxo de solicitação; campos válidos, sem falsa promessa de disponibilidade, mensagem estável e plano de fallback de cópia.
3. Todos os originais e mídias da base preservados; auditoria dos derivados divergentes pendente de promoção.
4. CI de lint, typecheck, testes e build na mesma revisão candidata; segurança/backend históricos não suprimidos.
5. Revisão visual desktop/mobile, confirmação de informações comerciais e textos legais, e aceite explícito para publicação.

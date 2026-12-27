# STATUS — Vanessa Braz

Atualizado: 2026-12-23. Candidata standalone (manual); base `6bf8a704c4dc95feff3667d3b0bbfeb3aee1fec3`, PR #8. A decisão do proprietário substitui a dependência obrigatória do Sistema-SaaS-Geral, sem alterar esse projeto.

## Entrega candidata
- Site e catálogo públicos sem consulta Supabase, sem montagem de Auth e sem pagamento.
- Solicitação manual via canais existentes, validação de datas/campos e fallback para cópia.
- Preservados layout, rotas públicas, dados confirmados, mídias, migrations, autenticação inativa e testes históricos.
- Sem merge, DNS, deploy ou mudança em infraestrutura; nenhum serviço contratado.

## Gates e riscos
- CI histórico do HEAD base: PASS (run 36231365839); NÃO transfere PASS para nova revisão.
- Visual histórico: outro SHA. Novo teste visual, CI e CodeQL da candidata: verificar runs/acompanhamento, sem declarar PASS por inferência.
- Sem clone físico Windows: auditoria de árvores GitHub, não do Tartaruga-PC01.
- Mídias: 185 binários originais + 2 metadados, todos idênticos ao acervo histórico; variantes responsivas PR #4 e hardening PR #5 preservados nas origens, não promovidos automaticamente.
- Catálogo, endereço completo, horários, autorização de mídias e textos jurídicos ainda pendentes.
- Confirmar trigger real do Worker e autorização explícita antes de publicar.

Ver `docs/adr/0004-standalone-manual-booking.md` e `docs/handoffs/VANESSA-STANDALONE-20261223.md`. Status anterior preservado na revisão base:
https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/blob/6bf8a704c4dc95feff3667d3b0bbfeb3aee1fec3/.agent/STATUS.md

## Continuação da versão B
Base B escolhida pelo proprietário. Marca localizada no acervo original. Ajustes visuais, seleção de imagens, galeria horizontal e solicitação por tema na branch do PR #9. Consulte [handoff da revisão](../docs/handoffs/VANESSA-B-20261223.md) e os checks do HEAD. Produção e homologação continuam pendentes.

## 24/12/2026 · Temas e canais

Revisão de prévia solicitada pelo proprietário. [Checkpoint dos temas](../docs/handoffs/VANESSA-TEMAS-20261224.md) e [roteiro dos canais](../docs/ATENDIMENTO-WHATSAPP-INSTAGRAM.md). O PR #9 acompanha os testes remotos. Agendamento manual mantido.

## 24/12/2026 · Segurança

[Revisão independente do salão](../docs/handoffs/VANESSA-SEGURANCA-20261224.md). Conferir o estado da prévia no PR #9 e os critérios em SECURITY.md antes de qualquer autorização de produção.

## 27/12/2026 · Atendimento

[Conciliação da versão B com o ensaio local](../docs/handoffs/VANESSA-ATENDIMENTO-20261227.md). Operação manual preservada. A [revisão do n8n](../docs/handoffs/VANESSA-N8N-SEGURANCA-20261227.md) substitui o resultado anterior para o ensaio isolado. Ativação externa continua bloqueada.

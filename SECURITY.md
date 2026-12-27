# Segurança do salão Vanessa Braz

## Escopo e comunicação

O site é estático no Cloudflare Workers. O agendamento manual termina nos canais oficiais. As rotas legadas de administração e conta redirecionam sem montar painéis ou conectar ao Supabase. Autenticação, pagamentos online, webhooks, gravação de reservas e serviços do SaaS estão fora da aplicação ativa. A reativação de qualquer um requer revisão de autorização no servidor, validação, limites de uso, logs e tratamento dos dados.

Relate problemas em canal privado aos responsáveis pelo repositório. Não inclua segredos, dados pessoais, prints de clientes, URLs de mensagens ou arquivos de configuração em issues, comentários e logs públicos. Para credencial potencialmente exposta, suspenda o lançamento, avise o responsável, revogue ou gire a chave no provedor e avalie histórico e registros de uso em ambiente restrito. Apagar um arquivo não invalida uma credencial.

## Antes de cada prévia

1. Confirme PR, branch, SHA e escopo. Revise permissões administrativas e 2FA do GitHub, Google e Cloudflare nas respectivas contas. Confira os administradores e integrações necessários, proteção da branch principal e o destino de publicação. Não deixe a prévia usar segredos de produção.
2. Use uma cópia isolada do commit com Node 22.12+ da série 22 ou Node 24 e o lockfile. Rode `npm ci`, `npm audit --audit-level=high`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:security` e `npm run build`. O CI deve executar o teste PostgreSQL com banco efêmero. Requerer CI e CodeQL da revisão. Achados altos ou críticos impedem a liberação até correção ou aceite de risco específico e documentado.
3. O build bloqueia arquivos inesperados, mapas de fonte e indicadores conhecidos de segredos no pacote público. O teste local de padrões é parcial e deve ser complementado pela revisão humana. Nunca guarde credenciais em VITE_*. O site independente não requer variáveis públicas.
4. Validar os originais selecionados com `npm run check:drive -- DIRETORIO_DAS_COPIAS`. A pasta de origem deve permitir no máximo leitura pública para a importação atual. Trate todas as mídias presentes no GitHub público, inclusive as que ficaram fora do site, como acessíveis. Exija autorização específica para cada foto antes de incluí-la. Não compartilhe pastas de clientes ou documentos privados com o importador.
5. Em prévia, execute `npm run check:preview -- URL SHA_COMPLETO`. Verifique o identificador da versão, HTML e pacotes JS/CSS, controles de resposta e a integridade de cada mídia. Abra a página inicial, navegue por teclado, alterne o tema, teste galeria, contato, mapa, calendário e pedido combinado em celular e computador. Use dados fictícios. Confira os textos de saída sem enviar mensagens. Verifique os nomes, horários e formas de pagamento com o salão.
6. A política do pacote permite a aplicação local, as fontes do Google e o mapa do estabelecimento. Verifique HTTPS, domínio definitivo, regras de cache, WAF e ausência de indexação em prévias no painel. A política de privacidade e os termos de trabalho precisam de revisão antes da publicação definitiva. Confirme eventual autorização comercial, revisão visual e janela com responsável pelo retorno.

## Retorno e prevenção

- Registre o último SHA estável e a URL fixa correspondente antes de qualquer promoção. Preserve a versão saudável no histórico do Cloudflare. Para restaurar uma prévia, extraia o arquivo daquele SHA em diretório novo, instale o lockfile, reconstrua e compare os arquivos com o pacote anterior. Gere outra branch para validar. Não sobrescreva o histórico.
- Em produção, mediante autorização, selecione a versão estável no histórico de implantações do Worker e use rollback. Refaça os testes de rotas, mídia, agenda e contato e confirme o SHA servido. Se o problema motivar a volta a uma versão com riscos conhecidos, suspenda a promoção e avalie uma correção isolada. Não há banco ativo para restaurar nesta vitrine.
- Semanalmente, acompanhe alertas, atualizações do Dependabot e CodeQL. Mensalmente e a cada troca de equipe, confira permissões, 2FA, contas dos provedores, regras de publicação, arquivos do Drive e mídias autorizadas. Trimestralmente, refaça o ensaio de restauração em cópia isolada. Registre revisão, data, responsável, pendências e resultado.

Fontes do projeto e do provedor

- [Baseline do Toolbox](https://github.com/tupiniquimtechsolution-blip/Tupiniquim_AI_Dev_Studio/blob/main/docs/AI_TOOLBOX/SECURITY_BASELINE.md)
- [Cabeçalhos de recursos estáticos do Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/headers/)

## Atendimento separado

O build e o npm audit da raiz cobrem a vitrine. O ensaio do WhatsApp usa uma árvore separada, com lockfile em apps/n8n. Instale em cópia separada com Node 24. Preserve o banco anterior e mantenha fechados o túnel e os canais de saída. Rode `node scripts/whatsapp/verificar-runtime.mjs` antes de preparar envio ou conectividade externa. Erro de auditoria ou alertas altos e críticos bloqueiam ambos os atalhos. Não publique o editor ou o webhook simulado. O guia de ensaio fica em [data/state](data/state/GUIA-WHATSAPP-CLOUD-N8N-2026-12-24.md).

O inventário de origem e o de arquivo histórico são distintos. As únicas cópias aceitas fora da pasta ativa são as previamente relacionadas em `scripts/drive-archive.json`, verificadas com o SHA-256 do inventário original. Nunca inclua uma mídia de uso atual nessa relação. A ausência de qualquer outro arquivo exige revisão. Verifique a procedência e a autorização de uso antes de propor uma mudança de inventário.

# 24/12/2026 · Segurança e prévia do salão

PRJ-4, frentes de aplicação e infraestrutura, solicitação direta do proprietário. [PR #9](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/pull/9) em standalone/manual-20261223. Cópia Linux isolada, sem acesso ao clone Windows. A descrição do PR registra o SHA candidato e o resultado dos controles remotos.

## Origem e limites

A base da versão B é o PR #8. A revisão imediatamente anterior é [33d987b](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/commit/33d987b21e693fb6d053ed19dea0b15392a5c9c9), conferida nos 506 arquivos do GitHub e em revision.json da [prévia de branch](https://standalone-manual-20261223-vanessa-braz.tupiniquim-techsolution.workers.dev/). O outro repositório de acervo não é a origem desta implantação.

## Evidências locais

- Antes, npm audit registrou 18 entradas, sendo 4 críticas, 3 altas e 11 moderadas no conjunto de dependências diretas e transitivas. Após atualizar o lockfile e fazer instalação isolada, zero alertas naquele levantamento. Esses números incluem ferramentas de desenvolvimento. Planejar migração das séries legadas do ESLint e Recharts.
- Build com lista de arquivos permitidos, sem injetar variáveis de ambiente da vitrine, scripts e estilos locais separados do HTML e política de segurança em _headers. Teste de padrões em arquivos do projeto e no pacote. Revisão de histórico e varredura invasiva não executadas.
- Seleções de depilação só vêm do estado da navegação. Nome e serviço rejeitam controles de texto. A mensagem continua no link externo do WhatsApp ou na área de transferência do Instagram. A página de privacidade explica o fluxo. Navegação por teclado, títulos de rota e controle de referência revisados.
- PASS na restauração local da revisão anterior a partir do arquivo do GitHub e dependências instaladas daquela revisão. O dist reconstruído coincidiu byte a byte com a cópia anterior. [Prévia anterior](https://3fa1b31b-vanessa-braz.tupiniquim-techsolution.workers.dev/). Não foi aplicado rollback no provedor.
- Os 16 originais selecionados foram comparados com as cópias de referência do Drive. As pastas específicas de serviços ainda não estão configuradas. O site usa mídias locais da seleção e ilustrações. A revisão de permissões é tratada com o proprietário em privado.

## Próximas ações

Conferir as evidências do PR, autorizações de imagem inclusive no histórico público, acessos e 2FA nos provedores, WAF, domínio, termos e privacidade antes de liberar produção. O manual de manutenção e de retorno está em [SECURITY.md](../../SECURITY.md). Não houve publicação em produção, alteração no Templo, mudança no SaaS, envio de mensagens ou operação financeira.

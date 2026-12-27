# Vanessa Braz · prévia hospedada · 23/12/2026

Frente 06, integração de hospedagem em Work, PRJ-4, referências TASK-174 e TASK-165, issues #6 e #7. Continuidade solicitada pelo proprietário em tupiniquimtechsolution-blip/Vanessa-Braz, PR #9, branch standalone/manual-20261223 a partir de c6b2f0d301316214bbaf6f3633e1e4183fb9d55a. Workspace Linux parcial reconciliado com a árvore remota. O commit deste registro identifica a candidata.

## Como revisar

1. Usar o Worker próprio vanessa-braz. Conferir a branch de produção no painel antes de qualquer configuração. Para prévias, usar o recurso de Previews da branch e o comando de prévia, sem alterar produção, domínios, segredos ou DNS. Nunca executar o importador histórico para testar uma branch. Ele grava na main.
2. Conferir a URL retornada pelo provedor. Executar `npm run check:preview -- URL SHA_COMPLETO` com o commit da branch. A verificação recusa revisão anterior, retorno de HTML no lugar de imagem, redirecionamento ou divergência dos arquivos. Conferir a interface e o agendamento sem enviar mensagem. Registrar no PR a URL estável e, quando disponível, o link da revisão fixa.
3. O site funciona com arquivos estáticos, fallback SPA e solicitação manual. Sem dependências do SaaS Geral, credenciais de cliente, pagamentos ou consulta ao Drive a cada acesso.

## Curadoria

A [pasta de origem](https://drive.google.com/drive/folders/16dGWA3s7DInFaQQ1y76Sij8SWNpfEbMI) é a referência de mídia. O conector do Drive permitiu conferir por SHA-256 as 15 fotos selecionadas e logo.jpg. As 157 fotos importadas coincidem em nome e tamanho com o inventário do Drive. Este registro não certifica os vídeos nem autoriza publicação em produção.

- Para conferir uma pasta sincronizada, executar `npm run check:drive -- "CAMINHO_DA_PASTA"`. A checagem só lê os 16 originais selecionados. O manifesto em scripts/drive-selection.json relaciona os originais aos 12 JPEG, 3 WebP e 2 tamanhos da marca usados no site.
- Novas mídias exigem curadoria. Conferir autorização, criar ou revisar o grupo visual em src/lib/media.ts e atualizar o manifesto com o SHA-256 do original e dos derivados aplicáveis. O build confere os arquivos servidos, sem enviar o restante do acervo à hospedagem. Os demais arquivos permanecem no Git e no Drive.
- O build inclui revision.json. A prévia depende de um build do provedor na branch correta. O workflow de comparação A/B gera somente as revisões históricas e não comprova publicação.

## Continuidade

A versão de partida tinha CI e CodeQL bem-sucedidos, sem check Workers Builds no PR #9. Na branch histórica do PR #8 havia check de produção e de prévia. Não usar essa branch para testar alterações do PR #9. Aguardar comprovação do provedor para declarar a nova prévia disponível. Acompanhar checks do novo SHA. Homologação do proprietário e produção permanecem pendentes. Notion e Miro sem alterações.

## Ativação da prévia na Cloudflare

Em 23/12, a configuração do Worker vanessa-braz confirmou o vínculo com este repositório e a branch de produção `chatgpt/clandestine-layout-refresh`. O endereço previsto para a branch do PR #9 retornava 404. A opção de builds de prévia estava desativada. Foi habilitada e conferida após recarregar o painel. Mantidos o comando de prévia `npx wrangler preview` e o filtro de caminhos `*`. A configuração inclui outras branches de prévia do mesmo repositório. Nenhum merge ou comando de produção foi executado.

A revisão anterior `0cb682c8791ec679b8b7db656f401ae8de0896ad` passou em [CI](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/actions/runs/51314963669) com 49 testes e PostgreSQL, e em [CodeQL](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/actions/runs/51314963656). Este registro aciona um novo build na branch do PR #9. Consultar a [descrição do PR](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/pull/9) para o SHA, endereços e resultados da conferência desta revisão.

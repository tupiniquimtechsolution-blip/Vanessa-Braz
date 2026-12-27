# Salão Vanessa Braz · correção do ambiente n8n · 27/12/2026

Codex por delegação direta do proprietário, PRJ-4. Repositório Vanessa-Braz, branch `standalone/atendimento-20261227`. Base do ensaio `d34efb3c296f68ba729d832fb0c8592ef5069d4a`. O [PR 10](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/pull/10) identifica o SHA da candidata e as execuções remotas. Este registro atualiza o diagnóstico do [primeiro ensaio](VANESSA-ATENDIMENTO-20261227.md).

## Auditoria da instalação isolada

Resultados de `npm audit --json` em apps/n8n. O npm inclui dependentes afetados na contagem. Os números representam os pacotes sinalizados na data da verificação.

| Cópia | Críticos | Altos | Moderados | Baixos |
| --- | ---: | ---: | ---: | ---: |
| 1.123.112 original | 30 | 41 | 39 | 3 |
| 2.50.20 sem ajustes | 31 | 65 | 43 | 2 |
| 2.50.20 com lock da candidata | 0 | 0 | 4 | 0 |

- PASS para o limite de altos e críticos na candidata. O procedimento de [instalação limpa](../../data/state/GUIA-WHATSAPP-CLOUD-N8N-2026-12-24.md) desativa scripts automáticos e reconstrói especificamente sqlite3. A verificação confere versão, metadados da instalação e auditoria do lock. Um erro na auditoria bloqueia o procedimento.
- Risco residual de [cron-parser](https://github.com/advisories/GHSA-r9w7-75q6-r884) 4.9.0 nas duas cópias do Bull. O alerta se propaga a Bull, Rudder SDK e n8n. Bull chama parseExpression, ausente na linha 5 instalada na raiz. Não forçar essa troca nem o retorno a n8n 0.107.0 proposto pelo npm. O simulador não opera filas nem interpreta expressões cron. Acompanhar atualização compatível do Bull e repetir a auditoria.
- FAIL no diagnóstico ampliado de compatibilidade `npm ls --all --omit=dev` em Linux. Foram 22 apontamentos de versões incompatíveis ou dependências ausentes, contra 23 na referência 2.50.20 sem os ajustes. Foi preservada a configuração legacy-peer-deps do projeto. As 24 substituições de versões incluem mudanças de versão principal. Rever cada uma a cada atualização e retirar quando o pacote de origem incorporar a correção. Não estender o aceite a outras integrações.

## Evidências e limites

- PASS em Linux com Node 24.24.0 e npm 11.21.3. O n8n real recebeu 17 eventos fictícios no endereço de loopback. O teste verificou as execuções gravadas em SQLite, 16 respostas, quatro avisos e dois e-mails simulados. O evento de status ficou em silêncio. O banco foi criado apenas para o teste.
- PASS local em lint, tipos, 78 testes da vitrine, build e comparação dos arquivos gerados com a vitrine anterior. A auditoria da raiz teve zero alertas. PostgreSQL ficou reservado ao CI. Consulte o PR para o resultado independente do Windows e dos testes do site.
- NOT RUN na máquina física do proprietário. Preservados banco original e instalação do Windows. NOT RUN para mensagens externas, migração ou publicação em produção. BLOCKED para operação externa até revisão de compatibilidade, autorização e controles do guia. O site continua manual.

## Retorno e continuidade

Ao terminar, feche qualquer editor de ensaio e conserve a instalação anterior isolada. O comando de teste não migra o banco. Em caso de falha, abandone apenas a cópia descartável e mantenha os canais manuais. A [prévia anterior](https://9f78bf8f-vanessa-braz.tupiniquim-techsolution.workers.dev/) continua como referência da vitrine. Não exponha o n8n antigo. Antes de qualquer migração futura, valide backup e restauração da base junto com a chave de criptografia, em ambiente separado. Repita os testes após qualquer mudança no lock ou no fluxo.

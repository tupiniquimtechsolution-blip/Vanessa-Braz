# Salão · prévia e atendimento · 27/12/2026

Codex, execução direta do proprietário para PRJ-4, Vanessa-Braz. Branch standalone/atendimento-20261227. Consulte o PR desta branch para o SHA candidato, a URL do Cloudflare e os controles remotos. Nenhuma alteração no clone físico do Windows, na main, no SaaS ou no Templo.

## Cópias de referência

- Site B e controles do PR #9 em `4c3745d6f6bee9c1cd1ff724abe5e25d5b8a7b10`. 510 arquivos comparados com o arquivo do GitHub. [Prévia de retorno](https://0863c9f9-vanessa-braz.tupiniquim-techsolution.workers.dev/).
- Main em `6ff116fa5f3c126b65afab80d14e957e6d01f04e`. Os 12 arquivos do agente foram comparados pelos identificadores de blob. A main acrescentou um .gitignore independente do presente no PR #9. Esta candidata parte da main e conserva as duas listas de exclusões e a comparação visual. O PR #9 permanece intacto como referência. Não aplicar os dois PRs juntos.

## Aceite local

- PASS no lint, verificação de tipos, build da vitrine e ensaio com as 16 cópias selecionadas. A vitrine mantém a seleção de 53 mídias. A auditoria npm da raiz registrou zero. A coleta de preferências segue manual, sem código do n8n incluído no navegador.
- PASS em seis testes de integração com os textos do site. Os comandos de reprodução e o comportamento estão no [guia](../../data/state/GUIA-WHATSAPP-CLOUD-N8N-2026-12-24.md). A confirmação continua humana. Os avisos externos do gerador são genéricos. Nenhum dado real foi usado para simular clientes.
- PASS em duas instâncias efêmeras isoladas, Node 24 em Linux. Em cada uma foram conferidos os resultados da sequência de dez entradas do guia, mais visita, nome, serviço, data, hora, serviços e pagamento. Foram 17 execuções concluídas, 16 respostas, quatro alertas e dois e-mails de ensaio, sem transmissão a pessoas. O evento de status não recebeu resposta. Os dois processos foram encerrados. O segundo registrou indisponibilidade do catálogo MCP e do executor Python, ambos fora do fluxo JavaScript.
- FAIL na auditoria do runtime. Com npm 11 e instalação separada sem scripts automáticos, n8n 1.123.112 registrou 113 alertas (30 críticos, 41 altos, 39 moderados, 3 baixos). A comparação com 2.50.20 registrou 141 (31 críticos, 65 altos, 43 moderados, 2 baixos). Contagens de pacotes reportados em cada árvore, sem teste de exploração. Mantido o pin original somente para reprodução isolada com dados fictícios. A troca de versão exige ensaio adicional e revisão dos alertas.
- BLOCKED para comunicação externa, túnel e ativação. NOT RUN para Meta, SMTP, Telegram, Direct, scripts Windows e envio real. O guia antigo mencionava um JSON real ausente. O gerador agora exige origem homologada, ID da conta de envio e auditoria aprovada, e grava somente em runtime ignorado. O JSON de teste está versionado.
- A conferência da importação real, acessos do Drive, 2FA, domínio, WAF, mídia e documentos finais permanece com o proprietário e equipe antes de produção. Ver [política de segurança](../../SECURITY.md). Reverter a prévia significa voltar ao SHA do PR #9. Encerrar o ensaio não altera os links manuais do salão.

## Complemento · reconciliação da mídia

A leitura direta da origem identificou 138 dos 182 arquivos do inventário histórico e o logo, que tem validação separada. Os 16 originais da seleção atual estão na origem. Os outros 44 já existiam no repositório e ficaram relacionados pelo nome e SHA-256 em scripts/drive-archive.json. Só uma cópia histórica idêntica pode satisfazer uma dessas 44 entradas. Nenhuma foto do conjunto ativo pode usar essa exceção. A importação compara novamente os 182 hashes, mantém o logo fora da pasta histórica e verifica as 53 mídias da vitrine. Arquivos de outras pastas não são candidatos. O script só propõe mudanças em branch de revisão. O fluxo da main anterior permanece independente até eventual aprovação.

Em cópia isolada, o importador recusou cinco casos de teste, incluindo ausência de um arquivo adicional, ausência do logo, duplicata, origem inesperada e hash histórico alterado. Consulte o PR para a conferência final. Sem gravação no Drive, sem execução do workflow de importação do GitHub e sem alteração em produção.

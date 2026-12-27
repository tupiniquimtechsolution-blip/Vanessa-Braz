# Atendimento Vanessa Braz · ensaio local em 27/12/2026

A versão de [24/12](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/blob/6ff116fa5f3c126b65afab80d14e957e6d01f04e/data/state/GUIA-WHATSAPP-CLOUD-N8N-2026-12-24.md) registra o teste do agente no Windows. Preserve a instalação e o banco originais. As instruções de ativação, migração, preços e exposição da porta do editor daquele documento estão suspensas. Este ensaio usa somente dados fictícios e não requer conta da Meta, túnel, cartão ou tokens. A agenda segue manual.

## Teste automático no Windows

1. Extraia o ZIP da candidata em uma pasta nova e curta, separada da instalação antiga. Não copie credenciais, banco, arquivos de ambiente ou pastas de dependências.
2. Use Node.js 24 com npm no PATH ou uma cópia portátil 24 em `runtime\node` dessa pasta. A versão do Node usada pelo site é independente.
3. No Prompt de Comando, na raiz da cópia nova, execute `scripts\whatsapp\validar-n8n-local.cmd`. A instalação e a auditoria acessam os registros dos pacotes. O atalho recusa substituir uma instalação existente.
4. Aguarde a linha `PASS n8n 2.50.20 win32` e a conclusão sem erro. O teste importa o JSON de oito nós em uma base temporária, ativa só o simulador nessa base, confere 17 eventos e encerra o processo. Esperam-se 16 respostas, quatro avisos e dois e-mails simulados. Não há disparos. Para repetir na mesma cópia validada, use `node scripts/whatsapp/verificar-runtime.mjs && node scripts/whatsapp/testar-n8n.mjs` no Prompt.
5. Se falhar, guarde a etapa e o erro sem dados pessoais. Não force atualizações. Mantenha atendimento manual e túnel desligado. Consulte o [registro de segurança](../../docs/handoffs/VANESSA-N8N-SEGURANCA-20261227.md).

Em Linux, na cópia nova com Node 24, execute `cd apps/n8n && npm ci --ignore-scripts --no-audit --no-fund && npm rebuild sqlite3 && cd ../.. && node scripts/whatsapp/verificar-runtime.mjs && node scripts/whatsapp/testar-n8n.mjs`.

## Ensaio manual opcional

1. Na raiz com as dependências do site instaladas, rode `npm test -- tests/integration/atendimento.test.ts`. O teste usa os textos gerados pelo site e os nós Code do JSON. Não precisa do n8n.
2. Depois do teste automático, use `scripts\whatsapp\iniciar-n8n-local.cmd` no Windows. O editor escuta localmente e guarda a base em `runtime\n8n-v2-ensaio`. Use apenas em uma cópia limpa, com a porta 5678 livre. Não abra o banco da versão 1 na versão 2.
3. Rode `node scripts/whatsapp/gerar-workflow-teste.mjs` e importe `data/state/n8n-workflow-teste-local.json`. Confira os oito nós e as três saídas simuladas. Ative apenas essa cópia de teste local para verificar o estado entre chamadas. Use `http://127.0.0.1:5678/webhook/vb-teste`. O caminho webhook-test não é o usado pelo simulador.
4. Execute os passos abaixo no Prompt de Comando. Com Node no PATH também funciona `node scripts/whatsapp/simular-webhook.mjs 15550000001 --site=inicio`. HTTP 200 indica recepção. Confira as saídas nas execuções do fluxo local. Ao terminar, desative a cópia de ensaio e encerre o processo. Se precisar voltar, restaure a cópia anterior em ambiente isolado.

Roteiro de teste:

| Passo | Comando | O que deve aparecer |
|---|---|---|
| 1 | `scripts\whatsapp\simular-webhook.cmd 15550000001 --site=inicio` | Ensaio cliente: menu com 1 a 5 e FIM. Sem aviso. |
| 2 | `scripts\whatsapp\simular-webhook.cmd 15550000001 1` | Cabelos, unhas e depilação + link de Serviços. |
| 3 | `scripts\whatsapp\simular-webhook.cmd 15550000001 5` | Cliente: "Vou deixar sua conversa...". Vanessa: aviso de atendimento humano. |
| 4 | `scripts\whatsapp\simular-webhook.cmd 15550000001 MENU` | Menu de novo. Robô reaberto. |
| 5 | `scripts\whatsapp\simular-webhook.cmd 15550000001 --midia` | "Por aqui eu leio só mensagens de texto...". Sem aviso. |
| 6 | `scripts\whatsapp\simular-webhook.cmd 15550000001 --site=pedido` | Cliente: "Recebi seu pedido...". Vanessa: aviso genérico e ensaio de e-mail sem detalhes pessoais. Campo `pedido` no roteiro. |
| 7 | `scripts\whatsapp\simular-webhook.cmd 15550000001 MENU` | Menu de novo. |
| 8 | `scripts\whatsapp\simular-webhook.cmd 15550000001 --site=contato` | Cliente: contato. Vanessa: aviso genérico. |
| 9 | `scripts\whatsapp\simular-webhook.cmd 15550000001 FIM` | "Até logo!". Depois disso, mensagem comum fica em silêncio. |
| 10 | `scripts\whatsapp\simular-webhook.cmd 15550000001 --status` | Nada. Evento de status é ignorado. |

Observações:
- Texto livre com acento pode sair errado no Prompt de Comando. Use os presets `--site=...` ou rode pelo Git Bash.
- `--site=visita` e `--site=servicos` também existem.
- Para simular imagem, áudio ou documento, use `--midia`.
- Reimportar o fluxo zera o estado das conversas. Para começar limpo, use outro telefone (ex.: `15550000002`).


## Comportamento

Consulte o [roteiro do site e do Instagram](../../docs/ATENDIMENTO-WHATSAPP-INSTAGRAM.md). O fluxo aqui é exclusivo do WhatsApp. O Instagram continua manual. O botão de visita e a opção 2 oferecem o calendário e iniciam as perguntas uma a uma. O calendário com pedido completo termina a coleta diretamente. Só a Vanessa confirma horário e preço. O robô pausa após o pedido, transferência ou FIM. MENU ou outro marcador do site reabrem a conversa.

No ensaio, use dados fictícios mesmo ao testar mensagens de mídia. Cada conta e remetente têm uma conversa. A memória limita-se às últimas 500 conversas e 32 identificadores por conversa. O fluxo descarta entradas inativas por 24 horas na próxima execução. Isso não apaga backups nem históricos de execuções. O armazenamento estático é experimental e não garante deduplicação concorrente. Veja a [documentação do n8n](https://docs.n8n.io/code/cookbook/builtin/get-workflow-static-data/).

## Antes de qualquer ativação externa

- Este repositório entrega o JSON de ensaio e um gerador separado para uso futuro. Com a auditoria aprovada e após homologar domínio e número, defina localmente VB_SITE_ORIGIN (origem HTTPS sem barra final) e VB_PHONE_NUMBER_ID (ID numérico da Meta). `node scripts/whatsapp/gerar-workflow.mjs` gera `runtime/n8n-workflow-vanessa-braz.json` inativo e ignorado pelo Git. Nunca reutilize a URL de prévia ou publique arquivos de execução.
- Exija autorização específica, validação de custos, compatibilidade da conta com o celular, acesso restrito e revisão do runtime. Não migre o número nem cadastre pagamentos. Guarde segredos nas credenciais do n8n e proteja o banco, backups e chave de criptografia. Valide o número de origem, credenciais e destinatários. Telegram e SMTP são opcionais e exigem autorização individual. Os avisos genéricos remetem à caixa do salão. Confira falhas de entrega e mantenha o atendimento humano disponível.
- Exija um proxy dedicado verificado, rota exclusiva de webhook, validação da assinatura da Meta sobre o corpo original, verificação do desafio, limites de requisição e bloqueio de todos os demais caminhos. O proxy não está incluído. O atalho de túnel exige revisão explícita e nunca deve apontar para o editor. Sem essa proteção, mantenha o túnel fechado.
- Antes de uso real, valide retenção e expurgo inclusive sem tráfego, deduplicação durável com concorrência, processamento de erros e monitoramento sem dados pessoais. Reveja [configurações de execução](https://docs.n8n.io/hosting/configuration/environment-variables/executions/). Refaça os testes com conta de teste autorizada. Para reverter desative os fluxos novos e mantenha os canais manuais.

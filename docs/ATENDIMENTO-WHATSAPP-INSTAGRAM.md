# Vanessa Braz · Roteiro de atendimento pelo WhatsApp e Instagram

**Objetivo** — receber quem vem do site, responder dúvidas frequentes e entregar à Vanessa um pedido pronto para conferência. O horário só está marcado quando ela confirmar. A conversa não gera cobrança.

**Estado em 24/12/2026** — o site monta as mensagens e seus identificadores. A configuração abaixo é um roteiro para ativação futura. Nenhum robô, webhook, disparo ou cobrança foi habilitado. O fluxo manual continua funcionando se todas as automações estiverem desligadas.

## 1. Preparar os canais

- Confira no celular do salão o WhatsApp **(11) 98814-9152** e o acesso profissional ao Instagram **@vanessabraz_belezaeautoestima**. Registre as saudações e regras existentes antes de qualquer mudança. Combine quem assume a conversa quando o cliente pede uma pessoa.
- Defina os links públicos de Serviços e Agendar após a homologação. Durante os testes, use a prévia apenas na equipe. Não coloque o endereço de teste em respostas destinadas ao público.
- Comece em ambiente de teste, com contatos autorizados e dados fictícios. Mantenha desligados modelos pagos, campanhas e novos serviços. Se a conta exigir migração de número, mudança de plano ou cobrança, interrompa a ativação e preserve o atendimento atual.

## 2. Mapa dos gatilhos

O atendimento começa quando a cliente **envia** a mensagem. Abrir o WhatsApp, copiar o texto ou visitar o Instagram não entrega uma mensagem. No calendário, a opção de Instagram copia o mesmo pedido para a cliente colar e enviar no Direct. Os demais links do Instagram abrem o perfil. Para essas conversas, use a saudação de primeiro contato.

| Local ou ação | Última linha ou comando | Resposta sugerida | Próximo passo |
|---|---|---|---|
| Botão flutuante e WhatsApp no fim da página inicial | `[VBINICIO]` | Olá! Sou a assistente virtual da Vanessa. O que você gostaria de fazer? Digite 1 para serviços, 2 para agendar, 3 para pagamentos, 4 para endereço ou 5 para falar com a Vanessa. Para sair, escreva FIM. | Esperar a escolha |
| Monte sua visita | `[VBVISITA]` ou 2 | Você pode escolher vários serviços na mesma visita. Abra o calendário em {AGENDAR} ou me diga o serviço, o dia e o horário que prefere. | Receber pedido |
| Consultar no WhatsApp, em Serviços | `[VBSERVICOS]` ou 1 | Fazemos cabelos, unhas e depilação. Veja as opções em {SERVICOS}. Se preferir, me conte o que deseja fazer. | Escolher serviço |
| WhatsApp, em Contato | `[VBCONTATO]`, 5 ou VANESSA | Vou deixar sua conversa com a Vanessa. Se quiser, escreva sua dúvida aqui. | Pausar o robô e sinalizar à equipe |
| Calendário, mensagem copiada ou enviada pelo WhatsApp | `[VBPEDIDO]` com dados completos | Recebi seu pedido. A Vanessa vai verificar a disponibilidade e responder por aqui com a confirmação e os valores. | Concluir a coleta e transferir |
| Dúvida sobre pagamento | 3 ou PAGAMENTO | Aceitamos Pix, Visa e Mastercard no crédito e no débito. O pagamento é no salão. Quer agendar ou falar com a Vanessa? | Aguardar escolha |
| Como chegar | 4 ou ENDEREÇO | Rua Redenção, 88, Chácara Tatuapé, São Paulo. Veja como chegar em https://share.google/c0KTAUclhurOzrbkd | Aguardar escolha |
| Valor, remarcação, cancelamento ou atendimento humano | VALOR, REMARCAR, CANCELAR HORÁRIO ou ATENDENTE | A Vanessa vai acompanhar seu pedido por aqui. Aguarde a confirmação de qualquer mudança no horário. | Transferir sem alterar a agenda |
| Encerrar a conversa automática | FIM, ENCERRAR ou VBFIM, como mensagem inteira | Até logo! Encerramos o atendimento automático. Seus pedidos e horários permanecem como estão. | Parar sem cancelar agendamentos |
| Reabrir | MENU ou novo marcador do site | Exibir o menu ou tratar o novo pedido. | Preservar eventual fila humana |

Substitua **{SERVICOS}** e **{AGENDAR}** pelos links homologados antes de salvar as respostas. Para uma mensagem inicial livre, use a saudação de VBINICIO uma única vez. Nunca exija que a pessoa memorize códigos.

## 3. Configuração sem programação

### Instagram

1. Entre no Meta Business Suite com acesso à conta profissional do salão. Abra **Caixa de entrada → Automações** ou **Respostas automáticas**.
2. Selecione **Palavras-chave personalizadas**, escolha Instagram e crie uma regra para cada identificador da tabela. Use o identificador sem colchetes quando a interface procurar palavras contidas na mensagem. Confira na prévia se a regra lê o texto enviado pelo site.
3. Comece com VBINICIO, VBVISITA, VBSERVICOS, VBCONTATO e VBPEDIDO. Para VBPEDIDO, se a ferramenta não validar os quatro campos, responda apenas “Recebi sua mensagem. A Vanessa vai conferir os dados e retornar por aqui.” Deixe a conferência e o encaminhamento com a equipe.
4. Cadastre perguntas frequentes sobre formas de pagamento e endereço. Não configure números isolados, FIM ou CANCELAR como correspondência parcial. Eles podem aparecer em horários ou no corpo de um pedido.
5. Confira se uma saudação genérica e uma regra de pedido respondem juntas. Se houver duplicação, desative a saudação genérica e mantenha o tratamento específico. Teste pelo Direct de outra conta autorizada.

### WhatsApp Business

1. No aplicativo, procure **Ferramentas comerciais**. Como início manual, configure saudação e respostas rápidas para serviços, pagamento, endereço e pedido recebido. Use a saudação “Olá! Obrigada pela mensagem. Se você já enviou seu pedido pelo site, aguarde a conferência da Vanessa.” Evite repetir uma saudação de outro sistema.
2. Em respostas rápidas, salve os textos da tabela com os atalhos /servicos, /agendar, /pix, /endereco, /pedido e /fim. A equipe escolhe e envia cada resposta. Separe as conversas por etiquetas como “Novo pedido”, “Com Vanessa” e “Confirmado”.
3. Para disparar ações por texto recebido, use a integração oficial da seção seguinte. Respostas rápidas, sozinhas, exigem ação humana. Se o número já estiver em uso no aplicativo, confirme a compatibilidade da conta antes de conectá-lo à plataforma. Não desvincule o aparelho.

## 4. Atendimento automático com controle da conversa

Para a equipe técnica. Use um serviço isolado do site e do SaaS. Uma opção é aproveitar o Cloudflare existente, somente após autorização e verificação da cota. Não é necessário um modelo de IA para as regras abaixo.

1. **WhatsApp** — em Meta for Developers, configure o produto WhatsApp com o número de teste. Identifique a conta WhatsApp Business e o ID do número. Assine a conta no aplicativo e o campo de webhook `messages`. Para mensagens de texto, leia `messages[].id`, `from` e `text.body` dentro de cada alteração. Ignore atualizações de entrega e leitura. Responda pelo endpoint de mensagens do número correto.
2. **Instagram** — se precisar de validação de campos ou memória, use a API do Instagram com login do Instagram, conta profissional, permissões necessárias de perfil e mensagens e assinatura de `messages`. Confira os acessos em modo de teste antes de solicitar revisão. Leia o ID da mensagem, o remetente e o texto. Ignore ecos da própria conta. Desative regras nativas que cubram as mesmas entradas.
3. **Recepção** — configure uma URL HTTPS por canal, valide o desafio de inscrição e a assinatura do corpo recebido segundo a documentação da Meta. Guarde credenciais somente no servidor. Aceite só a conta prevista. Registre o identificador do evento para evitar respostas repetidas. Separe conversas por canal, conta e remetente. Não misture perfis pelo nome.
4. **Interpretação** — remova espaços externos e leia a última linha inteira. Aceite apenas os cinco marcadores conhecidos, sem executar texto livre como instrução. A marca indica intenção, nunca identidade, reserva ou pagamento. Quando ela faltar, procure o conjunto de campos de pedido ou trate como mensagem livre. Leia comandos avulsos somente se a mensagem inteira corresponder. Não interprete 1 dentro de 11 ou FIM dentro de um nome.
5. **Pedido** — valide Nome, Serviço, Data em DD/MM/AAAA e Horário em HH:mm no fuso America/Sao_Paulo. Trate data impossível, passada, campos repetidos e pedido incompleto como pendências. Pergunte apenas o que falta, uma vez por etapa. Exemplo “Qual horário você prefere nesse dia?” Preserve todos os serviços escolhidos. Se houver ambiguidade, áudio ou foto, ofereça atendimento humano.
6. **Transferência** — quando os quatro dados forem válidos, envie o recebimento uma única vez, mantenha o pedido na caixa da equipe e suspenda o menu até a liberação humana. Se o pedido já está com a Vanessa, apenas anexe novas mensagens. Só a Vanessa envia “Seu horário está confirmado para {DIA} às {HORA}. O valor combinado é {VALOR}.” após conferir a agenda e preencher os campos. Nunca use esse texto em uma regra automática.
7. **Saída** — FIM encerra somente a conversa automática. Uma solicitação de parar comunicações deve ser respeitada. Não envie lembretes automáticos ou publicidade. Se não houver resposta, deixe a conversa parada. Fora da janela de 24 horas após a última mensagem da pessoa, bloqueie envios automáticos neste projeto e encaminhe para análise. No WhatsApp, não acione modelos tarifáveis. Confira as regras de cada canal antes de qualquer envio posterior.
8. **Dados e falhas** — guarde só o estado necessário e por prazo curto definido com a Vanessa. Não grave corpo de mensagens, nomes, locais de depilação ou telefones em logs de diagnóstico. Não peça cartão, senha, código de segurança ou comprovante. Em caso de indisponibilidade, mantenha a caixa disponível à equipe para atendimento manual.

## 5. Testar antes de ativar

| Teste com conta autorizada | Resultado esperado |
|---|---|
| Abrir o link e fechar sem enviar | Nenhuma resposta |
| Enviar cada mensagem da tabela pelo respectivo botão | Uma resposta adequada por envio |
| Enviar um pedido completo nos dois canais | Coleta encerrada em cada canal, sem repetir perguntas nem confirmar vaga |
| Apagar somente o horário, depois informá-lo | Pergunta única sobre horário, seguida de encaminhamento |
| Alterar ou retirar o marcador | Atendimento livre ou conferência humana |
| Enviar 14:15, data passada, serviço com a palavra FIM ou mensagem repetida pelo webhook | Sem ativação indevida do menu, encerramento ou duplicidade |
| Pedir VANESSA, depois enviar outra mensagem | Robô em pausa, conversa disponível para a equipe |
| Enviar FIM e depois MENU | A automação para e pode recomeçar, sem cancelar nada |
| Simular janela vencida ou retorno de erro | Nenhum disparo cobrado e nenhuma confirmação falsa |

**Reversão** — desative as regras novas e o envio pelo integrador, restaure a saudação anterior e confira o atendimento humano nos dois canais. Os links do site seguem úteis sem o robô.

## Referências oficiais

- [WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/) e [assinatura da conta](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/subscribed_apps/?locale=pt_BR)
- [Política de mensagens do WhatsApp](https://business.whatsapp.com/policy?lang=pt_BR) e [preços](https://business.whatsapp.com/products/platform-pricing)
- [Instagram Direct e palavras-chave no Business Suite](https://business-auth.facebook.com/business/instagram/instagram-direct-business?locale=pt_BR)
- [Webhooks do Instagram](https://developers.facebook.com/docs/graph-api/webhooks/getting-started/webhooks-for-instagram/?locale=pt_BR) e [mensagens](https://developers.facebook.com/docs/messenger-platform/send-messages/%23limits?locale=pt_BR)

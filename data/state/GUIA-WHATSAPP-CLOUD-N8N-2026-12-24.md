# GUIA — API OFICIAL DO WHATSAPP (CLOUD API) + N8N AUTO-HOSPEDADO
Data: 24/12/2026
Objetivo: ligar um número do salão à API oficial da Meta e ter o primeiro fluxo de resposta automática no n8n.

## 0. O que você precisa antes de começar

| Item | Detalhe |
|---|---|
| Conta Facebook | Uma conta pessoal sua. Ela será a administradora do Portfólio Empresarial. |
| Dados da empresa | CNPJ (ou CPF), razão social, endereço, site ou perfil comercial. Usados na verificação da Meta. |
| Número do salão | Número que NÃO esteja aberto no WhatsApp comum nem no WhatsApp Business app. Fixo ou celular novo. |
| Forma de pagamento | Cartão internacional ou conta de anúncios. A Meta exige para cobrar depois da franquia de 1.000 respostas/mês. |
| Servidor | VPS Linux (Ubuntu 24.04, 2 vCPU, 4 GB RAM) ou PC sempre ligado. Não use o servidor do backup. |
| Domínio | Um subdomínio apontando para o IP do servidor, por exemplo `n8n.seudominio.com.br`. A Meta só aceita webhook HTTPS com certificado válido. |

Custos esperados: n8n Community = R$ 0. VPS = cerca de R$ 30–60/mês. Meta = R$ 0 até 1.000 mensagens de serviço/mês por número; depois, R$ 0,035 por mensagem.

---

## 1. Criar o Portfólio Empresarial (Meta Business)

1. Acesse `business.facebook.com` e entre com sua conta Facebook.
2. Clique em **Configurações** → **Portfólio empresarial** → **Criar**.
3. Preencha nome do negócio (nome do salão), seu nome e e-mail de contato.
4. Confirme o e-mail clicando no link que a Meta envia.
5. No painel do portfólio, abra **Configurações do negócio** → **Informações do negócio**. Preencha CNPJ, endereço, telefone e site (ou Instagram/perfil).
6. Abra **Usuários** → **Pessoas** e confirme que sua conta Facebook aparece como administradora.

## 2. Verificar o negócio e o domínio

1. Em **Central de Segurança** (ou **Verificação de negócio**), clique em **Iniciar verificação**.
2. Envie os documentos pedidos (cartão CNPJ, comprovante de endereço). A análise pode levar de 1 a 5 dias úteis.
3. Em **Configurações do negócio** → **Segurança da marca** → **Domínios**, adicione o domínio do salão (se tiver site) e verifique por registro DNS TXT ou arquivo HTML.

Observação: a verificação é grátis. Você pode testar a API antes de ela sair, com o número de teste da Meta (passo 5).

## 3. Criar o aplicativo da Meta com o produto WhatsApp

1. Acesse `developers.facebook.com/apps` → **Criar app**.
2. Em "Casos de uso", escolha **Conectar com clientes pelo WhatsApp** (ou "Business" e depois adicione o produto WhatsApp).
3. Dê um nome ao app, por exemplo `Salão — Atendimento`. Selecione o Portfólio Empresarial criado no passo 1.
4. No painel do app, abra **WhatsApp** → **Configuração da API**.
5. A Meta já cria uma **Conta do WhatsApp Business (WABA)** e um **número de teste** grátis.
6. Anote nesta tabela os três valores da página:

| Valor | Onde está | Anote aqui |
|---|---|---|
| Phone number ID (ID do número) | Configuração da API | |
| WhatsApp Business Account ID (ID da WABA) | Configuração da API | |
| App ID | Configurações do app → Básico | |
| App Secret | Configurações do app → Básico → Mostrar | |

7. Em **Configurações do app → Básico**, copie o **App Secret**. Guarde como senha.

## 4. Adicionar o número real do salão

1. Ainda em **WhatsApp → Configuração da API**, clique em **Adicionar número de telefone**.
2. Informe o número do salão (com +55 e DDD). Ele não pode estar em uso em nenhum WhatsApp.
3. Receba o código por SMS ou ligação e confirme.
4. Defina o **nome de exibição** (nome que o cliente vê, exemplo "Salão X"). A Meta revisa o nome; evite palavras genéricas.
5. Em **Configuração do perfil**, preencha foto, descrição, endereço e horário.
6. Pronto: o número já funciona na API. O app WhatsApp Business comum não deve mais ser usado nesse número.

## 5. Criar o token permanente (usuário do sistema)

O token que aparece na página de teste dura 24 horas. Para produção, use um token de usuário do sistema.

1. No Portfólio Empresarial: **Configurações** → **Usuários** → **Usuários do sistema** → **Adicionar**.
2. Nome: `n8n-bot`. Função: **Administrador**.
3. Clique em **Adicionar ativos**: selecione o app criado e a WA Business Account (WABA). Dê controle total aos dois.
4. Clique em **Gerar novo token**. Selecione o app e as permissões:
   - `whatsapp_business_messaging`
   - `whatsapp_business_management`
5. Copie o token e guarde em local seguro. Ele é longo e não será mostrado de novo.

## 6. Configurar forma de pagamento e cartão

1. No Portfólio Empresarial: **Configurações do negócio** → **Contas do WhatsApp** → escolha a conta.
2. Abra **Configurações da conta** → **Forma de pagamento** e cadastre o cartão.
3. Sem forma de pagamento, a Meta entrega as 1.000 primeiras mensagens de serviço do mês e bloqueia as seguintes.

## 7. Preparar o servidor (Docker + n8n + HTTPS)

Use Ubuntu 24.04 com Docker instalado. Coloque os arquivos em `/opt/n8n`.

Arquivo `/opt/n8n/.env`:

```
N8N_HOST=n8n.seudominio.com.br
N8N_PROTOCOL=https
N8N_WEBHOOK_URL=https://n8n.seudominio.com.br/
N8N_PROXY_HOPS=1
N8N_ENCRYPTION_KEY=cole-aqui-uma-frase-aleatoria-de-32-caracteres
GENERIC_TIMEZONE=America/Sao_Paulo
TZ=America/Sao_Paulo
POSTGRES_USER=n8n
POSTGRES_PASSWORD=troque-esta-senha
POSTGRES_DB=n8n
```

Observação: em n8n anterior à versão 2.30, use `WEBHOOK_URL=` em vez de `N8N_WEBHOOK_URL=`.

Arquivo `/opt/n8n/docker-compose.yml`:

```yaml
services:
  postgres:
    image: postgres:16
    restart: unless-stopped
    environment:
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
      - POSTGRES_DB=${POSTGRES_DB}
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}"]
      interval: 10s
      retries: 5

  n8n:
    image: docker.n8n.io/n8nio/n8n:latest
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    ports:
      - "127.0.0.1:5678:5678"
    env_file: .env
    environment:
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=postgres
      - DB_POSTGRESDB_PASSWORD=${POSTGRES_PASSWORD}
    volumes:
      - n8ndata:/home/node/.n8n

  caddy:
    image: caddy:2
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    command: caddy reverse-proxy --from n8n.seudominio.com.br --to n8n:5678
    volumes:
      - caddy_data:/data
      - caddy_config:/config

volumes:
  pgdata:
  n8ndata:
  caddy_data:
  caddy_config:
```

Comandos:

```
cd /opt/n8n
docker compose up -d
docker compose logs -f n8n
```

Confira:
- DNS `n8n.seudominio.com.br` aponta para o IP do servidor.
- Portas 80 e 443 abertas no firewall.
- `https://n8n.seudominio.com.br` abre a tela de criação de conta do dono do n8n.

Observação: o Caddy obtém o certificado HTTPS sozinho. Não use certificado autoassinado; a Meta não aceita.

## 8. Criar as credenciais no n8n

O n8n usa duas credenciais diferentes:

1. **WhatsApp Trigger OAuth2** (para receber mensagens)
   - Tipo: `OAuth2` / "WhatsApp Trigger OAuth2 API".
   - Client ID: App ID do passo 3.
   - Client Secret: App Secret do passo 3.

2. **WhatsApp Business Cloud** (para enviar mensagens)
   - Tipo: "WhatsApp Business Cloud API".
   - Access Token: token permanente do passo 5.
   - Business Account ID: WhatsApp Business Account ID do passo 3.

## 9. Importar o fluxo pronto

O fluxo pronto já tem os 8 nós e as regras do atendimento. Não é preciso montar If, Switch e ramos à mão.

1. Copie o arquivo `data/state/n8n-workflow-vanessa-braz.json` para o computador que abre o n8n.
2. No n8n: **Workflows → Add workflow** → menu `...` → **Import from File** → escolha o arquivo.
3. Abra **WhatsApp Trigger** → selecione a credencial OAuth2 do passo 8. Trigger on: **Messages**.
4. Abra **Enviar resposta WhatsApp** → selecione a credencial WhatsApp Business Cloud e escolha o número do salão no campo **Sender** (troca o valor `SELECIONE_O_NUMERO_DO_SALAO`).
5. Abra **Avisar Vanessa (Telegram)** → selecione a credencial Telegram API e cole o Chat ID da Vanessa no campo **Chat ID** (troca `SELECIONE_O_CHAT_DA_VANESSA`). Veja o anexo F.
6. Abra **Avisar equipe (E-mail)** → selecione a credencial SMTP, coloque em **From Email** o e-mail que envia e em **To Email** o e-mail da Vanessa ou da equipe (troca `SELECIONE_O_EMAIL_QUE_ENVIA` e `SELECIONE_O_EMAIL_DA_EQUIPE`). Veja o anexo H.
7. Clique em **Save** e ative o fluxo em **Active**.
8. Na ativação, o nó Trigger registra o webhook no app da Meta (endereço de retorno, verificação e campo `messages`) e inscreve a WABA. Se a Meta pedir verificação manual em **WhatsApp → Configuração → Webhook**, o próprio n8n já preenche o Verify token na ativação; use a **Production URL** mostrada no nó como Callback URL.

O que cada nó faz:

- **WhatsApp Trigger**: recebe as mensagens da Meta.
- **Normalizar mensagem**: ignora status, eventos sem mensagem e mensagens com mais de 24 h. Separa texto de mídia.
- **Roteiro de atendimento**: lê os marcadores do site, o menu 1 a 5, palavras-chave, FIM e MENU. Guarda o estado de cada telefone.
- **Enviar resposta WhatsApp**: manda a resposta ao cliente.
- **Tem aviso?** e **Avisar Vanessa (Telegram)**: filtram e mandam o aviso à Vanessa pelo Telegram quando o pedido é concluído ou o cliente pede atendimento humano.
- **Tem pedido?** e **Avisar equipe (E-mail)**: filtram pelo campo `pedido` e mandam um e-mail à equipe quando um pedido completo chega.

O pedido completo gera aviso nos dois canais (Telegram e e-mail). Se um deles não for usado, apague os nós correspondentes.

### Explicação: como seria montar à mão

Só para entender a lógica. Se for usar o fluxo pronto, não faça estes passos.

1. Um nó **WhatsApp Trigger** com o evento **Messages**.
2. Um nó **Filter** para deixar passar só `{{ $json.messages[0].type }}` igual a `text`.
3. Um nó **Switch** (modo Rules) para escolher a resposta conforme o texto: 1 serviços, 2 agendar, 3 pagamentos, 4 endereço, 5 falar com a Vanessa; qualquer outra coisa repete o menu.
4. Um nó **WhatsApp Business Cloud** (Message → Send → Text) em cada ramo do Switch, com Sender = número do salão, Recipient = `{{ $json.messages[0].from }}` e Text = a resposta do ramo.
5. Um nó **Telegram** para avisar a Vanessa.

O fluxo pronto troca os passos 2, 3 e 4 por dois nós Code ("Normalizar mensagem" e "Roteiro de atendimento"). Assim as regras, o pedido e o estado de cada conversa ficam num arquivo só, e não num emaranhado de ramos.

Observação: a Meta permite apenas um webhook de WhatsApp por app. Use um único nó WhatsApp Trigger no app inteiro. Se precisar de outro fluxo, use um nó Execute Workflow a partir desse trigger.

## 10. Testar

1. Com o fluxo ativo, envie "oi" de outro celular para o número do salão.
2. Abra o n8n → **Executions**. A execução deve aparecer em segundos com o campo `messages`.
3. O celular deve receber o menu. Responda "1" e confira a resposta.
4. Se não chegar nada:
   - Confirme que o fluxo está **Active**.
   - Confirme que o campo **messages** está inscrito no webhook do Meta.
   - Confirme que o app está inscrito na WABA (Configuração da API).
   - Confirme que `N8N_WEBHOOK_URL` é o domínio público HTTPS e que `https://.../webhook/...` abre de fora da rede.
   - Veja os logs: `docker compose logs -f n8n`.

## 11. Publicar e acompanhar

1. No Meta App, mude o app de **Development** para **Live** (botão no topo). Em modo de desenvolvimento, mensagens de números não cadastrados como testadores podem não chegar.
2. Cadastre a forma de pagamento (passo 6) antes de sair da franquia.
3. Acompanhe em **WhatsApp Manager** → **Insights**: qualidade do número e limite de mensagens.
4. Lembrete de horário fora da janela de 24 h exige **modelo (template)** aprovado. Crie em **WhatsApp Manager → Modelos de mensagem**, categoria Utilidade. Custo: R$ 0,035 por mensagem. Modelos de marketing custam R$ 0,3217.

## 12. Cuidados

- Não exponha o token. Ele fica só nas credenciais do n8n.
- Faça backup do volume do n8n e da `N8N_ENCRYPTION_KEY`. Sem a chave, as credenciais salvas não abrem.
- Não use o servidor do backup (`Desktop-3ks5iql`, disco E:).
- Limite respostas a 1 ou 2 mensagens por atendimento para ficar dentro da franquia de 1.000/mês.
- O bot deve responder só a mensagens recebidas (janela de 24 h). Não envie mensagens em massa.

## 13. Resumo da ordem

1. Portfólio Empresarial → 2. Verificação do negócio → 3. App + WABA + número → 4. Número real → 5. Token permanente → 6. Cartão → 7. Servidor n8n + HTTPS → 8. Credenciais no n8n → 9. Importar o fluxo pronto → 10. Teste → 11. App Live + acompanhamento.

---

# ANEXO — GATILHOS REAIS DO SITE VANESSA BRAZ
Data: 24/12/2026
Fonte: repositório `tupiniquimtechsolution-blip/Vanessa-Braz`, commit `33d987b` (`src/lib/attendance.ts`, `src/lib/booking-request.ts`, `docs/ATENDIMENTO-WHATSAPP-INSTAGRAM.md`).

## A. O que o site envia hoje

O site não chama a API. Cada botão abre `https://wa.me/5511988149152?text=...` com o texto pronto. O cliente precisa tocar em **Enviar** no WhatsApp. O último marcador, entre colchetes, é a intenção.

| Local no site | Marcador | Texto inicial |
|---|---|---|
| Botão flutuante e botão da página inicial | `[VBINICIO]` | Olá! Vim pelo site e gostaria de iniciar um atendimento. |
| Home, "Monte sua visita" | `[VBVISITA]` | Olá! Gostaria de combinar uma visita ao salão. |
| Página Serviços, "Consultar no WhatsApp" | `[VBSERVICOS]` | Olá! Gostaria de conhecer os serviços do salão. |
| Página Contato, cartão WhatsApp | `[VBCONTATO]` | Olá! Vim pelo site e quero falar com a Vanessa. |
| Página Agendar, pedido montado no calendário | `[VBPEDIDO]` | Oi, vim através do site... Nome / Serviço / Data / Horário / Origem: Site Vanessa Braz |

## B. Arquivos entregues

| Arquivo | Função |
|---|---|
| `data/state/n8n-workflow-vanessa-braz.json` | Fluxo pronto para importar no n8n. |
| `scripts/whatsapp/normalizar-mensagem.js` | Nó Code "Normalizar mensagem". |
| `scripts/whatsapp/roteiro-atendimento.js` | Nó Code "Roteiro de atendimento" (regras e estado). |
| `scripts/whatsapp/gerar-workflow.mjs` | Gera o JSON a partir dos dois arquivos acima. |

O fluxo tem 8 nós: WhatsApp Trigger → Normalizar mensagem → Roteiro de atendimento → Enviar resposta WhatsApp; e, a partir do Roteiro de atendimento, Tem aviso? → Avisar Vanessa (Telegram) e Tem pedido? → Avisar equipe (E-mail). O aviso à Vanessa sai pelo Telegram (anexo F). O pedido completo também sai por e-mail para a equipe (anexo H). O cliente não precisa de Telegram nem de e-mail.

## C. Como importar no n8n

A importação e as credenciais estão na **seção 9** deste guia. Em resumo:

1. Importe `data/state/n8n-workflow-vanessa-braz.json` pelo menu **Import from File**.
2. Escolha as credenciais nos nós (passo 8, anexo F e anexo H) e o número do salão no campo **Sender**.
3. Salve e ative o fluxo em **Active**.

Observação: o estado das conversas fica em `$getWorkflowStaticData`, gravado somente em execuções de produção (fluxo ativo). Exportar e importar o fluxo de novo zera o estado. O estado funciona com o n8n em processo único (compose do passo 7). Não use modo fila nem vários workers com este fluxo.

## D. Regras do roteiro (nó "Roteiro de atendimento")

| Entrada (mensagem inteira ou última linha) | Resposta | Estado depois |
|---|---|---|
| `[VBINICIO]` ou OI / OLÁ / MENU | Menu: 1 serviços, 2 agendar, 3 pagamentos, 4 endereço, 5 falar com a Vanessa; FIM para sair. | robô ativo |
| `[VBVISITA]` ou 2 | Pode escolher vários serviços; link do calendário ou informe serviço, dia e horário. | robô ativo |
| `[VBSERVICOS]` ou 1 | Cabelos, unhas e depilação; link de Serviços; pode contar o que deseja. | robô ativo |
| `[VBCONTATO]` ou 5 / VANESSA / ATENDENTE | Vou deixar sua conversa com a Vanessa. Se quiser, escreva sua dúvida aqui. | **humano** (robô em silêncio) |
| `[VBPEDIDO]` completo | Recebi seu pedido. A Vanessa vai verificar a disponibilidade e responder por aqui com a confirmação e os valores. | **humano**; pedido vai no campo `pedido` da saída |
| `[VBPEDIDO]` com campo faltando | Pergunta só o que falta: nome, serviço, data (DD/MM/AAAA, hoje ou futura) e horário (HH:MM, aceita 14h). Valida de novo ao receber. Resposta inválida repete a pergunta; 5, MENU, FIM ou novo marcador saem do pedido. | **pedido** até completar |
| 3 / PAGAMENTO | Pix, Visa e Mastercard no crédito e no débito; pagamento no salão. | robô ativo |
| 4 / ENDEREÇO | Rua Redenção, 88, Chácara Tatuapé, São Paulo + link do mapa. | robô ativo |
| VALOR, PREÇO, REMARCAR, CANCELAR | A Vanessa vai acompanhar seu pedido por aqui. Aguarde a confirmação de qualquer mudança no horário. | **humano** |
| FIM / ENCERRAR | Até logo! Encerramos o atendimento automático. Seus pedidos e horários permanecem como estão. | **humano** (robô em silêncio; só MENU ou novo marcador reabre) |
| Áudio, imagem, vídeo ou documento | Por aqui eu leio só mensagens de texto. Para falar com a Vanessa, digite 5. | só com o robô ativo |
| Outra mensagem | Repete o menu. Nunca confirma horário nem valor. | robô ativo |

Avisos à Vanessa (campo `aviso` do item, enviado pelo nó Telegram): pedido concluído leva nome, telefone, serviço, data e horário; atendimento humano (`[VBCONTATO]`, 5 / VANESSA / ATENDENTE, VALOR / PREÇO / REMARCAR / CANCELAR) leva nome, telefone, motivo e o texto do cliente.

Proteções: lê o marcador só na última linha inteira; comandos valem só se a mensagem inteira for o comando, sem diferença de acento ou maiúscula; lê todas as mensagens do evento do WhatsApp, não só a primeira; ignora mensagens repetidas da Meta (`messageId`); ignora eventos de status e mensagens com mais de 24 h; não responde a mensagens do tipo reação ou figurinha; data impossível ou passada é rejeitada; o fuso é America/Sao_Paulo (UTC-3 no cálculo da data).

## E. Ajustes antes de produção

1. **Número**: a API oficial não usa o número junto com o app WhatsApp Business. O número do salão (11) 98814-9152 está no app. Planeje a migração ou use outro número dedicado. Confirme o custo e o risco com a Vanessa antes.
2. **Links**: no nó "Roteiro de atendimento", troque `LINK_SERVICOS` e `LINK_AGENDAR` (hoje apontam para a prévia `3fa1b31b-vanessa-braz.tupiniquim-techsolution.workers.dev`) pelos links definitivos depois da homologação. Depois rode `bun scripts/whatsapp/gerar-workflow.mjs` e importe de novo.
3. **Aviso à Vanessa e à equipe**: o fluxo avisa pelo Telegram (anexo F) e, quando o pedido é completo, também por e-mail (anexo H). Falta criar o bot com o Chat ID e a credencial SMTP com os e-mails. O nó "Avisar Vanessa (Telegram)" recebe os itens com o campo `aviso`; o nó "Avisar equipe (E-mail)" recebe os itens com o campo `pedido`. Se preferir avisar por WhatsApp, a mensagem é iniciada pelo salão e exige modelo pago dentro da regra de 24 h.
4. **Sem serifa**: não são enviados lembretes nem modelos pagos. Fora da janela de 24 h o fluxo descarta o evento.
5. **Custo**: n8n grátis; 1.000 mensagens de serviço grátis/mês; só há cobrança acima disso. O servidor do n8n é custo à parte (VPS ou PC ligado). A política do projeto pede custo fixo zero; a alternativa sem mensalidade é a mesma lógica em Cloudflare Worker, já usada pelo site.
6. **LGPD**: o estado guarda nome, serviço, data e horário por telefone em memória do fluxo. O próprio fluxo mantém só as 500 conversas mais recentes. Apague o estado por completo quando a Vanessa definir o prazo. O aviso no Telegram fica no histórico da conversa da Vanessa com o bot.

---

# ANEXO F — AVISO À VANESSA PELO TELEGRAM
Data: 24/12/2026
Objetivo: o robô avisa a Vanessa no Telegram quando um pedido é concluído ou um cliente pede atendimento humano. O cliente continua usando só o WhatsApp. Só a Vanessa precisa do Telegram. O Telegram não cobra pelo bot.

## F.1 Quando chega um aviso

- **Pedido concluído**: nome, telefone, serviço, data e horário. Vale para pedido do site (`[VBPEDIDO]`) e para pedido completado no WhatsApp.
- **Atendimento humano**: `[VBCONTATO]`, 5 / VANESSA / ATENDENTE, ou mensagem com VALOR, PREÇO, REMARCAR ou CANCELAR (vai junto o texto do cliente).

O aviso sai pelo nó "Avisar Vanessa (Telegram)", depois do filtro "Tem aviso?". Se o Telegram falhar, o cliente já recebeu a resposta do WhatsApp e o erro só aparece em **Executions**.

## F.2 Criar o bot no Telegram

1. No celular da Vanessa, instale o Telegram e entre com o número dela.
2. Abra a conversa com `@BotFather` (tem selo azul) e toque em **Start**.
3. Envie `/newbot`.
4. Digite o nome do bot, por exemplo `Salão Vanessa Braz - Avisos`.
5. Digite um usuário que termine em `bot` e tenha de 5 a 32 letras, números ou `_`, por exemplo `VanessaBrazAvisos_bot`. Esse usuário não pode ser trocado depois.
6. O BotFather responde com o **token**, parecido com `123456789:AAH...`. Copie e guarde como senha.

## F.3 Iniciar a conversa e copiar o Chat ID

1. Abra o link do bot (`https://t.me/<usuario_do_bot>`) e toque em **Start**.
2. Envie qualquer mensagem, por exemplo "oi". Sem este passo o bot não pode mandar mensagem para ela.
3. No navegador, abra `https://api.telegram.org/bot<TOKEN>/getUpdates`, trocando `<TOKEN>` pelo token.
4. Procure `"chat":{"id":` e copie só o número que vem depois. Esse é o Chat ID (exemplo: `123456789`).
5. Se a página vier vazia, mande outra mensagem ao bot e atualize a página.
6. Para avisar outra pessoa também, crie um grupo com o bot, mande uma mensagem no grupo e use o Chat ID do grupo.

## F.4 Ligar no n8n

1. No n8n: **Credentials → Add credential → Telegram API**.
2. Nome: `Telegram Vanessa`. Em **Access Token**, cole o token do BotFather. Clique em **Save** (o n8n testa a conexão).
3. Abra o fluxo e o nó **Avisar Vanessa (Telegram)**.
4. Em **Credential**, escolha `Telegram Vanessa`. Em **Chat ID**, cole o número do passo F.3 (troca o valor `SELECIONE_O_CHAT_DA_VANESSA`).
5. Salve o fluxo e ative em **Active**.
6. Teste do outro celular: digite 5 ou conclua um pedido. A Vanessa recebe o aviso no Telegram e o cliente recebe a resposta no WhatsApp.

## F.5 Problemas comuns

- **"chat not found"**: a Vanessa ainda não mandou mensagem ao bot (F.3) ou o Chat ID está errado.
- **Aviso não chega**: confira se o fluxo está ativo, se o nó "Tem aviso?" tem item passando e abra **Executions** para ver o erro do nó do Telegram.
- **Token vazou**: envie `/revoke` ao BotFather, crie um token novo e atualize a credencial no n8n. O token é uma senha.
- O nó está com **Continue** ligado: uma falha no Telegram não impede a resposta ao cliente.

---

# ANEXO G — N8N LOCAL E TESTE DO FLUXO
Data: 24/12/2026
Objetivo: testar o roteiro num n8n local, sem gastar nada, primeiro com o webhook simulado (sem credenciais) e depois com o número de teste da Meta.

**Status: CONCLUÍDO em 24/12/2026.** O n8n 1.123.112 foi instalado em `apps/n8n`, o fluxo de teste foi importado e ativado, o servidor local subiu em `http://localhost:5678` e o webhook simulado foi exercitado com 10 passos. As respostas, os avisos e o estado entre mensagens conferem com o esperado.

## G.1 O que está preparado (instalação e teste concluídos)

| Item | Onde | Situação |
|---|---|---|
| n8n 1.123.112 | `apps/n8n` | **Instalado.** `npm install --omit=dev --legacy-peer-deps` concluído com sucesso (1.657 pacotes, saída `INSTALL_EXIT=0`). Node 22 em `runtime/node`. |
| Dados do n8n | `runtime/n8n-data/.n8n` | Criado no primeiro start. Banco SQLite com o fluxo de teste importado e ativo. |
| Fluxo de teste | `data/state/n8n-workflow-teste-local.json` | Gerado, importado e ativado no n8n local. 7 nós. |
| Simulador do webhook | `scripts/whatsapp/simular-webhook.cmd` e `simular-webhook.mjs` | Testado contra o n8n local. Todos os passos retornaram `HTTP 200` e `{"message":"Workflow was started"}`. |
| Túnel temporário | `bin/tools/cloudflared.exe` e `scripts/whatsapp/tunel-cloudflared.cmd` | Binário baixado (versão 2026.12.2). Túnel não testado (só é preciso para a Meta). |
| Atalho do n8n | `scripts/whatsapp/iniciar-n8n-local.cmd` | Testado. Sobe o n8n em `http://localhost:5678`. |

Nada foi gravado no E:. O n8n local é grátis e não envia telemetria (diagnóstico e avisos de versão desligados). O teste do fluxo com o webhook simulado foi concluído e confere com o esperado.

Para repetir a instalação do zero (se necessário): apague `apps\n8n\node_modules` e rode na pasta `apps\n8n`, com o Node de `runtime\node`, `npm install --omit=dev --legacy-peer-deps`. Depois siga G.2.

## G.2 Iniciar o n8n local

Testado em 24/12/2026. Passos executados:

1. Abra a pasta do projeto no Explorer e dê duplo clique em `scripts\whatsapp\iniciar-n8n-local.cmd`.
2. Aguarde a linha `Editor is now accessible via: http://localhost:5678`.
3. Abra `http://localhost:5678` no navegador.
4. Na primeira vez, crie a conta de dono (e-mail e senha locais; o e-mail não precisa existir).
5. Para parar: feche a janela preta ou aperte Ctrl+C. Os dados ficam em `runtime\n8n-data`.

## G.3 Importar e ativar o fluxo de teste

1. No n8n: menu do fluxo (canto superior direito `...`) → **Import from File** → escolha `data\state\n8n-workflow-teste-local.json`.
2. Clique em **Save**.
3. Ative o fluxo em **Active**. Obrigatório: o estado das conversas só grava em fluxo ativo, chamado pela URL de produção.
4. A URL de produção é `http://localhost:5678/webhook/vb-teste` (aparece no nó "Webhook simulado"). Não use a URL de teste (`/webhook-test/...`), que não grava estado.

O fluxo de teste tem 7 nós: Webhook simulado → Extrair evento Meta → Normalizar mensagem → Roteiro de atendimento → Ensaio resposta ao cliente; e Roteiro de atendimento → Tem aviso? → Ensaio aviso à Vanessa. Os dois nós de ensaio só mostram o que seria enviado; não chamam WhatsApp nem Telegram. Este fluxo de teste foi gerado antes do ramo de e-mail (anexo H) e não o inclui.

Executado em 24/12/2026: o fluxo de teste foi importado e ativado no n8n local.

## G.4 Simular o webhook (sem credenciais)

Executado em 24/12/2026. Todos os passos retornaram `HTTP 200` e `{"message":"Workflow was started"}`. As respostas e avisos conferem com a tabela abaixo.

Abra o Prompt de Comando na pasta do projeto e rode (mesmo telefone em todos os passos):

```
scripts\whatsapp\simular-webhook.cmd 5511999999999 --site=inicio
```

Resultado esperado (ainda não verificado): o n8n responde `HTTP 200` e `{"message":"Workflow was started"}`. Abra **Executions**, clique na execução e confira:
- **Roteiro de atendimento**: campos `reply`, `aviso` (quando houver) e `pedido`.
- **Ensaio resposta ao cliente**: campo `texto` = o que o cliente receberia no WhatsApp.
- **Ensaio aviso à Vanessa**: só aparece quando há aviso (pedido concluído ou atendimento humano).

Roteiro de teste:

| Passo | Comando | O que deve aparecer |
|---|---|---|
| 1 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 --site=inicio` | Ensaio cliente: menu com 1 a 5 e FIM. Sem aviso. |
| 2 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 1` | Cabelos, unhas e depilação + link de Serviços. |
| 3 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 5` | Cliente: "Vou deixar sua conversa...". Vanessa: aviso de atendimento humano. |
| 4 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 MENU` | Menu de novo. Robô reaberto. |
| 5 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 --midia` | "Por aqui eu leio só mensagens de texto...". Sem aviso. |
| 6 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 --site=pedido` | Cliente: "Recebi seu pedido...". Vanessa: aviso com nome, telefone, serviço, data e horário. Campo `pedido` no roteiro. |
| 7 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 MENU` | Menu de novo. |
| 8 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 --site=contato` | Cliente: contato. Vanessa: aviso com motivo "botão de contato do site". |
| 9 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 FIM` | "Até logo!". Depois disso, mensagem comum fica em silêncio. |
| 10 | `scripts\whatsapp\simular-webhook.cmd 5511999999999 --status` | Nada. Evento de status é ignorado. |

Observações:
- Texto livre com acento pode sair errado no Prompt de Comando. Use os presets `--site=...` ou rode pelo Git Bash.
- `--site=visita` e `--site=servicos` também existem.
- Para simular imagem, áudio ou documento, use `--midia`.
- Reimportar o fluxo zera o estado das conversas. Para começar limpo, use outro telefone (ex.: `5511999999998`).

Estado entre mensagens: conferido. Após a sequência, o estado gravou `mode: humano` para o telefone de teste, o que prova que `$getWorkflowStaticData` persiste entre execuções de produção.

## G.5 Trocar o ensaio pelo envio real

O fluxo de teste não é o fluxo de produção. Para enviar de verdade:

1. Importe `data/state/n8n-workflow-vanessa-braz.json` (fluxo real, com WhatsApp Trigger, envio real, Telegram e e-mail).
2. Crie as credenciais (passo 8, anexo F e anexo H): WhatsApp Trigger OAuth2, WhatsApp Business Cloud API, Telegram API e SMTP.
3. Selecione as credenciais nos 4 nós, o número no campo Sender do envio e os e-mails no nó de e-mail. Ative.

## G.6 Testar com o número de teste da Meta

Pendente. Passos previstos para quando o n8n local estiver instalado e o fluxo testado com o webhook simulado.

1. Crie o app da Meta (passos 1 a 3 do guia). Na página **WhatsApp → Configuração da API**:
   - Anote o **Phone number ID**, o **WhatsApp Business Account ID (WABA)**, o **App ID** e o **App Secret**.
   - Em **Para**, adicione o celular que vai testar (a Meta envia um código). O número de teste só conversa com até 5 números autorizados.
   - Use o token temporário da página (dura 24 h) como Access Token da credencial WhatsApp Business Cloud.
2. O n8n local precisa de uma URL pública HTTPS para a Meta entregar o webhook. Abra outra janela e rode:
   ```
   scripts\whatsapp\tunel-cloudflared.cmd
   ```
   Copie o endereço `https://<algo>.trycloudflare.com` que aparecer. O túnel é grátis e temporário.
3. Feche o n8n se estiver aberto e suba de novo apontando o webhook para o túnel. No Prompt de Comando:
   ```
   set WEBHOOK_URL=https://<algo>.trycloudflare.com/
   scripts\whatsapp\iniciar-n8n-local.cmd
   ```
4. Importe o fluxo real, selecione as credenciais, escolha o número de teste no campo Sender e ative o fluxo. Na ativação, o nó Trigger registra o webhook no app da Meta e inscreve a WABA.
5. Do celular autorizado, mande uma mensagem para o número de teste (por exemplo "oi"). A conversa abre a janela de 24 h.
6. Em **Executions**, confira a execução. O celular deve receber o menu. Depois teste "1", "5" e um pedido montado pelo site.
7. Para o aviso no Telegram, configure o bot da Vanessa (anexo F). Para o aviso de pedido por e-mail, configure a credencial SMTP (anexo H). Sem essas credenciais, o erro só aparece em Executions e o cliente continua recebendo resposta.

Observações:
- Se a Meta recusar a ativação por já existir webhook no app: apague a inscrição em **WhatsApp → Configuração → Webhook** no painel do app e ative de novo.
- O app em modo **Development** já entrega mensagens do número de teste para os celulares autorizados.
- O túnel expõe o n8n local na internet enquanto estiver aberto. Feche o túnel (Ctrl+C) ao terminar o teste.

## G.7 Problemas comuns no teste local (previsto)

- **HTTP 404 no webhook**: o fluxo não está ativo ou o caminho está errado. Use `/webhook/vb-teste` com o fluxo ativo.
- **Estado não guarda entre mensagens**: você ativou o fluxo? Está usando a URL de produção? Rodou tudo com o mesmo telefone?
- **Porta 5678 ocupada**: no Prompt de Comando, rode `set N8N_PORT=5679`, `set WEBHOOK_URL=http://localhost:5679/` e inicie de novo. Atualize o endereço no simulador com `set VB_WEBHOOK_URL=http://localhost:5679/webhook/vb-teste`.
- **Aviso não aparece**: só há aviso em pedido concluído ou atendimento humano (5, `[VBCONTATO]`, VALOR, PREÇO, REMARCAR, CANCELAR).
- **O que não funciona sem credencial**: o nó WhatsApp Trigger de verdade não pode ser ativado sem a credencial OAuth2 da Meta e sem URL pública. Por isso o teste local usa o fluxo com Webhook simulado.

---

# ANEXO H — AVISO DE PEDIDO POR E-MAIL (EQUIPE)

## H.1 Como funciona

- O nó "Tem pedido?" lê o campo `pedido` da saída do "Roteiro de atendimento". Só passa quando o pedido está completo (nome, serviço, data e horário).
- O nó "Avisar equipe (E-mail)" manda um e-mail em texto com nome, telefone (com link do WhatsApp), serviço, data e horário.
- O e-mail só sai quando o pedido é concluído: pedido do site (`[VBPEDIDO]` completo) ou pedido completado na conversa.
- O nó está com **Continue** ligado: se o e-mail falhar, o cliente já recebeu a resposta e o erro aparece em **Executions**.
- O Telegram continua avisando pedidos e atendimento humano. Para desligar o Telegram de vez, apague os nós "Tem aviso?" e "Avisar Vanessa (Telegram)"; nesse caso os pedidos de atendimento humano ficam sem aviso.

## H.2 O que configurar (opção grátis: Gmail)

Use uma conta Gmail do salão (ou pessoal) só para enviar os avisos.

1. Entre na conta Google que vai enviar os e-mails.
2. Ative a verificação em duas etapas em `myaccount.google.com/security`.
3. Em `myaccount.google.com/apppasswords`, crie uma senha de app com o nome `n8n Salão`. Copie a senha de 16 letras (sem os espaços).
4. No n8n: **Credentials → Add credential → SMTP**. Preencha:

| Campo | Valor |
|---|---|
| User | o endereço Gmail completo (ex.: `salao.vanessabraz@gmail.com`) |
| Password | a senha de app de 16 letras |
| Host | `smtp.gmail.com` |
| Port | `465` |
| SSL/TLS | ligado |
| Client Host Name | deixe vazio |

5. Salve a credencial com o nome `SMTP Salão`. O n8n testa a conexão.
6. Abra o fluxo e o nó **Avisar equipe (E-mail)**.
7. Em **Credential**, escolha `SMTP Salão`.
8. Em **From Email**, use o mesmo endereço Gmail do campo User.
9. Em **To Email**, coloque o e-mail da Vanessa ou da equipe. Para mais de um, separe por vírgula: `vanessa@exemplo.com, equipe@exemplo.com`.
10. Salve o fluxo e ative em **Active**.
11. Teste do outro celular: conclua um pedido (pelo site ou completando as perguntas). O e-mail deve chegar em segundos. O cliente recebe "Recebi seu pedido..." no WhatsApp.

## H.3 Alternativa grátis sem Gmail (Brevo)

1. Crie uma conta grátis em `brevo.com` (300 e-mails por dia).
2. Em **SMTP & API → SMTP**, copie o login e a chave SMTP.
3. Crie a credencial SMTP no n8n com: Host `smtp-relay.brevo.com`, Port `587`, SSL/TLS desligado (STARTTLS), User = login, Password = chave SMTP.
4. No nó, use em **From Email** um endereço validado em **Remetentes** na Brevo.

## H.4 Problemas comuns

- **"Invalid login" ou "Bad credentials" no Gmail**: a senha normal do Gmail não funciona por SMTP. Use a senha de app do passo 3 e confirme que a verificação em duas etapas está ativa.
- **"Connection timeout" ou porta bloqueada**: tente Port `587` com SSL/TLS desligado (STARTTLS).
- **E-mail não chega para a Vanessa**: confira o campo To Email, a caixa de spam e o remetente. Domínio próprio pode cair em spam; marque como "não é spam" uma vez.
- **Nenhum e-mail chega**: veja em Executions se o nó "Tem pedido?" passou item. Só há pedido completo quando os 4 campos são válidos (nome, serviço, data de hoje ou futura, horário).
- **Custo**: zero. Gmail e Brevo têm plano grátis para o volume do salão. O n8n não cobra por envio de e-mail.
- **LGPD**: o e-mail leva nome, telefone e serviço do cliente. Use só endereços da equipe do salão e apague e-mails antigos quando a Vanessa definir o prazo.

# Vanessa Braz · Contato, Serviços e Agendamento · 23/12/2026

Frentes 04 e 06 em Work, solicitação direta do proprietário, PRJ-4, TASK-174 e TASK-165. Repositório tupiniquimtechsolution-blip/Vanessa-Braz, PR #9, branch standalone/manual-20261223. Base conferida em ab9b7c9ee4870b05c9d51c75f119f7791a66b6b5. O commit deste registro identifica a revisão. Workspace Linux parcial reconciliado com o GitHub. Produção, SaaS, banco, DNS e dados originais preservados.

## Interface

- Contato com três canais em relevo, fundo cinza claro e seção de visita. Dados da [ficha indicada pelo proprietário](https://share.google/c0KTAUclhurOzrbkd) e do mapa incorporado, nota e contagem datadas. Revisar horários e nota quando a ficha mudar. As avaliações completas permanecem no Google. O mapa carrega de forma independente das solicitações.
- Agendamento manual em calendário real de São Paulo, com troca de mês, dias passados desabilitados, dia atual e dia selecionado distintos, edição de serviço, montagem e cópia da mensagem. Nenhuma data indica vaga garantida. O horário de funcionamento divulgado não é uma lista de vagas.
- Referências fornecidas pelo proprietário no [calendário](https://codefronts.com/components/css-calendar-designs/pure-css-calendar-no-javascript/) e nos [botões](https://codefronts.com/snippets/css-social-buttons/linktree-style-bio-page-link-buttons/). Implementação em React e CSS da própria aplicação.

## Fotos de Serviços

As novas pastas do Drive ainda não foram identificadas. A versão inicial utiliza uma foto por grupo da seleção já revisada para cada tema. A galeria geral e a home conservam a origem e o sorteio existentes. A seleção temporária de cada tema cede lugar às fotos exclusivas quando o respectivo álbum recebe itens.

1. Obter os dois links do proprietário, conferir originais, permissões de uso e categorias. Usar apenas links compartilháveis sem chaves ou credenciais. Preparar derivados aprovados em apps/web/public/media/services/cabelos ou unhas.
2. Em src/lib/service-albums.json registrar para cada tema a pasta canônica do Drive e itens com path relativo à pasta pública, sha256 do arquivo servido e alt descritivo. Usar nomes simples sem espaços. A curadoria é manual. O build recusa pastas iguais, arquivos de outra categoria e hashes divergentes. Não executar o fluxo legado com escrita em main.
3. Conferir novamente o teste de independência dos álbuns, a seleção do Drive e a prévia com npm run check:preview -- URL SHA. Validar a galeria geral de 15 fotos e a navegação das duas coleções.

## Verificação

Lint, tipos e build locais passaram. Foram 53 testes locais aprovados e um teste de PostgreSQL reservado ao CI. Verificação de 16 originais do Drive passou. Chromium com recursos externos bloqueados verificou largura em 320, 390, 640, 768, 1024 e 1366 px. Interações em cinco larguras com toque emulado nos celulares, teclado, ampliação, navegação circular, montagem do pedido e preservação da galeria. Nenhuma mensagem enviada.

[Resultados remotos e URL da revisão](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/pull/9). Aguardam avaliação do proprietário em aparelhos físicos, confirmação das novas pastas, revisão legal e autorização separada de produção. Sem alterações no Notion ou Miro.

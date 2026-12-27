# Vanessa Braz · Cartões dos serviços · 23/12/2026

Frentes 04 e 06 por solicitação direta do proprietário. PRJ-4, continuidade de TASK-174 e TASK-165 no [PR #9](https://github.com/tupiniquimtechsolution-blip/Vanessa-Braz/pull/9), branch standalone/manual-20261223. Base ae58a06d9e03cf2246f177b0fae983be50e8fa2e conferida em cópia isolada Linux com os 464 arquivos do GitHub. O histórico do PR identifica o SHA desta revisão.

## Revisão para teste

- Os 42 cartões permitem selecionar vários procedimentos, sem preços. A imagem ocupa 40% do cartão horizontal e fica acima do texto em contêineres de até 420 px. O controle de seleção aceita teclado e toque em qualquer parte do cartão.
- Sete cartões usam trabalhos do salão. Os outros 35 identificam imagens ilustrativas, sendo 32 novas e três já disponíveis. As imagens geradas ficam fora do portfólio real. O vínculo de cada serviço está em src/lib/service-cards.json.
- A abertura conserva as duas chamadas e perde o quadro de três colunas. A FAQ tem sombra de texto discreta. Apenas os três atalhos de categoria em “Monte sua visita” recebem o efeito de pressão, com alternativa para movimento reduzido.
- Sem alterações nos originais do Drive, no SaaS, em produção, no banco, no Notion ou no Miro. Nenhuma mensagem enviada e nenhum merge.

## Verificação e continuidade

PASS local em lint, tipos, build e validação dos 16 originais do Drive. Suíte local com 64 testes aprovados, dos quais 14 na suíte de segurança. O teste com PostgreSQL real fica a cargo do CI.

PASS em Chromium nas larguras 320, 390, 640, 768, 1024, 1280, 1366 e 1440 px. Conferidos os cartões, imagens, foco, efeito de pressão e ausência de preços. Em 320, 390, 768 e 1366 px também foi testada a combinação de categorias até a montagem da mensagem de WhatsApp.

A descrição do PR registra os resultados remotos por revisão. A [prévia da branch](https://standalone-manual-20261223-vanessa-braz.tupiniquim-techsolution.workers.dev/) acompanha o trabalho. Próxima ação do proprietário é avaliar o novo layout e a correspondência entre as imagens e os procedimentos. Produção fora do escopo.

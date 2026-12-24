# Diretrizes de homologação Vanessa Braz — 23/12/2026

Decisões explícitas do proprietário nesta conversa. Aplicar à versão escolhida depois da comparação de baselines. Não confundir requisitos com implementação.

1. Logotipo oficial no lado esquerdo do menu/banner persistente durante a rolagem, no lugar da estrela; mesma marca no favicon. Nenhum arquivo nomeado logo/favicon/brand/marca localizado nas árvores consultadas. Identificar ou receber o arquivo oficial antes de substituir. Não inventar.
2. Barra de navegação deve acompanhar a composição do fundo do site, sem faixa branca visualmente desconectada. Manter legibilidade, contraste e comportamento sticky/mobile.
3. Fotos de conteúdo sorteadas de forma aleatória e independente em cada carregamento completo, sem sequência de visitas, sem armazenamento persistente usado para escolher lotes, sem ordem definida por dispositivo. Uma sessão SPA mantém a seleção estável na navegação interna. Não confundir garantia de aleatoriedade com impossibilidade matemática de repetir uma foto em visitas independentes.
4. Agrupar por semelhança visual (mesma pessoa/resultado/ângulo/cena e derivados da mesma origem) com curadoria real, alternar grupos antes de repetir e evitar adjacências similares. Não inferir somente por nome; manter originais e derivados. Testar sessões novas e recargas. O acervo atual é suficiente para compor o catálogo e será ampliado pelo proprietário. Nomes/preços/duração não inferidos por fotos.
5. Galeria horizontal, setas anterior/próximo e gesto lateral em telas touch; acesso por teclado e foco visível, respeitar movimento reduzido. Referência comportamental: galeria do Templo (não importar stack, marca ou código do outro projeto).
6. Estética editorial/premium e humana conforme DESIGN_DIRECTION. Não usar layout genérico de IA. Revisar densidade, hierarquia, tipografia, decoração, CTAs, legibilidade e autenticidade. Skill anti-AI-slop instalada no repositório com licença MIT da origem fixada.
7. Usuário escolhe baseline após visualizar as versões completas existentes. Repositório histórico de acervo sem aplicação executável não pode ser apresentado como site alternativo fictício. Não excluir nenhum repositório sem decisão explícita posterior, recuperação comprovada e autorização aplicável.

## Produto progressivo
- Fase 1: site/catálogo e portfólio, solicitação manual (WhatsApp, Instagram).
- Fase 2: conteúdo social curado com links a posts reais, autorização de mídias, melhoria de conversão e gestão própria opcional.
- Fase 3: catálogo estruturado, profissionais, horários e disponibilidade, reserva com confirmação transacional server-side em backend próprio (Supabase, se viável), RLS e mitigação de double booking.
- Fase 4: contratação/checkout com Stripe somente se necessário e aprovado; valor definido pelo servidor, webhook assinado, idempotência, reserva expira/cancelamento, conciliação e regras comerciais, sem dados de cartão no site.
- Fase 5: área do cliente/admin autenticada apenas por necessidade, histórico e gestão. Sem depender do Sistema-SaaS-Geral; Cloudflare preferencial; Vercel opcional. Zero custo adicional fixo, tarifas reais de pagamento sujeitas a autorização.

## Retomada de 23/12/2026

O proprietário escolheu a versão B (PR #8, `6bf8a70`). Essa escolha aprova a base visual. A revisão seguinte requer homologação própria. A marca foi localizada como `logo.jpg` na pasta original documentada em MEDIA_USAGE. O arquivo foi incluído no Drive depois do lote de 185 mídias. Os derivados para o menu e a aba mantêm a composição original.

A revisão no PR #9 mantém o fluxo manual. Cabelos e unhas são temas do portfólio, com campo editável na solicitação. Nomes de procedimentos, valores, duração e disponibilidade precisam de confirmação comercial. Ver [handoff da versão B](handoffs/VANESSA-B-20261223.md).

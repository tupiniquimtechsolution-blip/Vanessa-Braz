# Comparação preservada das versões

A árvore completa de VanessaBraz-Beleza-e-Autoestima main @ 8e4c3048367ebc3bbcae99d5a1f011fae2908a5d e as branches 01 e qwen/media-human-premium-design não apresentam package.json, index.html, código de aplicação ou configuração de build. Esse acervo não é um segundo site executável. Sua origem e mídia permanecem preservadas. Vanessa-Braz main também é uma origem histórica sem app executável; branches avançadas contêm aplicações.

Para comparação honesta, usar dois snapshots **do próprio Vanessa-Braz**, sem modificar seus SHAs:
- A: Arena @ 74dd4b81964b92dd8e5730f55c04bbbc0d2314ea (versão completa anterior; histórico técnico).
- B: PR #8 @ 6bf8a704c4dc95feff3667d3b0bbfeb3aee1fec3 (versão pública visual atual candidata; site observado em https://vanessa-braz.tupiniquim-techsolution.workers.dev/, SHA do deploy não verificado).

A workflow de comparação gera screenshots desktop/mobile e build navegável local, quando executada com sucesso. Sem deploy e sem tocar nas branches de origem. Não apresentar screenshots ou artifacts como existentes até o run concluir.

## Execução do build local obtido do artifact
Extrair o ZIP, iniciar `python serve-preview.py` na pasta extraída e abrir http://127.0.0.1:4173. Use somente para revisão visual; não envie solicitações e não informe dados pessoais reais. Nenhum Supabase/Stripe configurado no workflow.

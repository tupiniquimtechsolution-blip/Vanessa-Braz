# Checkpoint VANESSA-STANDALONE-20261223

- Agente: consolidação técnica (chat exclusivo Vanessa Braz)
- Projeto: PRJ-4; issues #6/#7; Notion TASK-174 / TASK-165. TASK-14 preserva a decisão histórica anterior.
- Repositório principal: tupiniquimtechsolution-blip/Vanessa-Braz
- Base: 6bf8a704c4dc95feff3667d3b0bbfeb3aee1fec3 (PR #8)
- Workspace: API GitHub + ambiente remoto de validação parcial; clone local Windows não acessível.
- Escopo: site manual standalone; sem login/cobrança/dados de agenda no site.

## COPY → RECONCILE → VALIDATE

| Fonte | SHA | Resultado |
|---|---|---|
| main | eff2fa85b88c829115fc68b19cf0d4c3e5f87a4e | Ancestral, 51 commits atrás da revisão visual |
| PR #8 | 6bf8a704c4dc95feff3667d3b0bbfeb3aee1fec3 | Baseline visual, agendamento por mensagem mantido |
| PR #2 / Arena | 74dd4b81964b92dd8e5730f55c04bbbc0d2314ea | Ancestral, backend histórico já herdado |
| VanessaBraz-Beleza-e-Autoestima | 8e4c3048367ebc3bbcae99d5a1f011fae2908a5d | 185 mídias originais + 2 metadados todos iguais em caminho e SHA Git blob na base |
| PR #4 | 3fd46af4566178dd6dfea66dd363a9466faffde9 | 159 derivados ausentes, 11 divergentes em mesmo caminho; não substituir curadoria atual, conservar branch e mapear abaixo |
| PR #5 | 736e7215c8b6f33f1284827bf77e5b4a67005647 | Hardening Vercel/webhook divergente; não promover porque Vercel e webhook estão fora do escopo manual; preservar para revisão |
| Branch local histórica | d3e15551e3bdb8a906e8d58144b79051db1987d0 | Divergente, código e documentação histórica preservados; não substituir o layout candidato |

As árvores foram obtidas em GitHub com `truncated=false`. Comparação usa caminhos e SHA de blob (não abertura física dos binários). Nenhuma mídia adicionada, substituída ou removida. Variantes PR #4 permanecem disponíveis na origem; somente promover após aprovação visual/uso.

## Derivados PR #4 ausentes (caminho e SHA)
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.38-799dfd8a.webp` — `8da7dfed09c0d04f7dc61ed0aa4c9bf0ec58a9dc`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.39-1-11d9d252.webp` — `8dc8e3b33b6a2d1c7b01e4ab8917c3ea210aa412`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.40-47b249e5.webp` — `a9d41b3f852c3ba2fd5223a7c6c193ce71113dd1`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.42-47d7cd6f.webp` — `fbd27f7666f0f74445b7475d5cd5e7bbbe34d496`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.43-bf400f40.webp` — `ced0dd4afdfa8413aeb7da87e63217ad50330ea0`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.45-a928af47.webp` — `44e7bb3ee28dd034b38309424b26db957cc4b542`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.46-8227416d.webp` — `fc600b0bdb729a64b236a6666fa66806ddf5c850`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.47-1-97ffd28d.webp` — `d5a3634b0262731d36ca99e68fc37139514cf7de`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.49-51c5243a.webp` — `9680c4884e702d96455a86e0f84931669a5d461f`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.50-60105930.webp` — `ca0a2d60e419e7b9639a8a4a31f5b81122b19e1e`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.51-73104450.webp` — `a2c6784586dac1a0a9cf60c150c800b2e0ef75ad`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.52-6435adab.webp` — `5edf68ac79b97d343826a48aeefb1458bc4d9954`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.54-022828e2.webp` — `9629794e1ea7a582fc069f2bf5b93ba260893d9c`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.04-8e7252c4.webp` — `450e648478eba3b7694e5b0eb8284744928a8576`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.05-c6b7d30e.webp` — `d7e8f4d09acc48c93d35acd028037e9b4cd1fe1d`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.06-3d66cfa0.webp` — `2771bc58d9840eaadca8ef91c0326190764338ef`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.07-078bc554.webp` — `963f7c5bec3998c5032238bc63fb1bbf24bf546e`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.08-13804368.webp` — `aba4fbb0f187b4a0a6aead1e6700894d6d9606c4`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.09-b128d12e.webp` — `e4fa20e2d987e661921995fea55c5205abaf490e`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.29-f75a326d.webp` — `ee807c64d0dce0fc649c54a2d767ec8736b6d13f`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.30-989d7b9a.webp` — `78dc1b45acade32074bc3c349e3361c9f8cfc706`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.31-017738a3.webp` — `a1e9c7070c43c085df0f8b9f6819bf5a67d8d183`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.32-dfb6b026.webp` — `b7a112a8855d76f573af3a08f8a89fb6a26825c0`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.33-c5f8bdd5.webp` — `c2ee46e33f83f84e856acdc53a87a715b37651c6`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.34-ba230c0d.webp` — `0f024dbd2e651f849e6ceb0b182387bb3eb951f4`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.38-fd056810.webp` — `1d63815646653a6c3fc20f5bea9b162e8aea3be7`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.44-e7aa07c8.webp` — `95c1aa313e0f6b3c103f3e7ee75c6890e2c5653a`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.45-7207267a.webp` — `b8896b83983406f4d64263575b183916aeaa7789`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.53.48-8112dfbb.webp` — `6548abb8199b5b94147be242e58d4575986b916b`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.23.51-121a8bba-320w.webp` — `6eaef6e4aab2659e29852287ef60ec24dafb2931`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.23.51-121a8bba-480w.webp` — `9dbd33b1cc6b8c7d25dd858fc7d7be28c3c971f3`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.23.51-121a8bba-640w.webp` — `9f376115b05f1bf7812b2fb0fa0b6a7a961ea3a1`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.23.51-121a8bba-960w.webp` — `a81c956b78baf990873b5e4a236cdd5cea207901`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.24.30-df8e25a1-320w.webp` — `eafa3d1d043ec33d6903a98415b15280fcc17eef`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.24.30-df8e25a1-480w.webp` — `e83ceb86c0be77dabb99d7894ee4c51b7b82c0b2`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.24.30-df8e25a1-640w.webp` — `5a543ef424d022b0f86d4524bf15dbe71df59251`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.30-1-fc3283cf-320w.webp` — `40779ed25d0b2d0d2c34df99f43ab0cb9dbf4600`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.30-1-fc3283cf-480w.webp` — `2e798a654d5e326c4f654546b036ba62ea437b27`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.30-1-fc3283cf-640w.webp` — `23f67f8ffab7ba447fd0cfba522e61b0df3eb892`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.30-1-fc3283cf-960w.webp` — `572d09a664af6c820efcb3dc7c3694f3f06dedf6`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.30-606cc281-320w.webp` — `71d9eeef48943e34552c942c3c7730ffd9d52006`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.30-606cc281-480w.webp` — `2cc2d77af603b1473912001f4c233f345e778e74`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.30-606cc281-640w.webp` — `24fe5a556c328ed519493d7f4e1e022d4f936297`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.31-d476f468-320w.webp` — `1f39f7ccd625f556ce10349f2971c4d1a3cc5608`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.31-d476f468-480w.webp` — `57cbb2719890eed17c6eb9ec3462c6afcd287068`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.31-d476f468-640w.webp` — `a8b2ac58105b3b340f9130896c67778b7aa6ac73`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.31-d476f468-960w.webp` — `876d3b63ecda1ecd4cb89925886bb732691f3669`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.32-1-8e7b7802-320w.webp` — `fac7f4acbb92d2ca88ca21f6854f7b8cc03477f6`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.32-1-8e7b7802-480w.webp` — `dac3419bd85b679071cca2ca21cc0cdd6ba9ad1b`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.32-1-8e7b7802-640w.webp` — `fa80ebe1be01d0a38eecc2c47d749e40da329995`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.32-1-8e7b7802-960w.webp` — `df9b18548353c76c5bb99e0790eed6e408b61ebf`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.32-bde00ee6-320w.webp` — `94a4f46c43e0a5e90a079d2ac9d89960bd086e0f`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.32-bde00ee6-480w.webp` — `0a93e7d60226311c803fa721230187ad9dc031da`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.32-bde00ee6-640w.webp` — `57fc0fb340ed5577a941a339f9433a08486d5ac9`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.33-a1b70797-320w.webp` — `20265a0adf2b858bc9b711b29f8a9dfde8bf418a`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.33-a1b70797-480w.webp` — `fc9c0a4fc656c4a4aeb41729a0fef1c007263c49`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.33-a1b70797-640w.webp` — `354e2864161f37900af1628be3ab7f1828ccdc3b`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.34-a54adf88-320w.webp` — `5e73c1bd6f9f041cc6f20146536034f93016170f`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.34-a54adf88-480w.webp` — `211d01348cf6d13b4be9d8889c4084ddb765b231`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.34-a54adf88-640w.webp` — `8d3b8c853c2fb61e6908364fdcaf973ffbf40d5f`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.34-a54adf88-960w.webp` — `9f438f247d388853c4384ce868c93500ca471f7c`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.35-c4f9f102-320w.webp` — `c25ccf2838216a9e980f89e6a8477688c5d46014`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.35-c4f9f102-480w.webp` — `3f387366e5ec605a68ebe3738073645bb0d36468`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.35-c4f9f102-640w.webp` — `fcca6a607fc26309cdbee7a24bcb002e6f375aac`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.36-dc1b7dd0-320w.webp` — `9b099c0275db2d78da2658d986572974c9c7796a`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.36-dc1b7dd0-480w.webp` — `7e6c2009715f76144bf1d9dbf549a57921b3f9e5`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.36-dc1b7dd0-640w.webp` — `9469b2de3e8580bfe44731ea8947b53aaedd7978`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.38-799dfd8a-320w.webp` — `4f36e18701b5956f90a61b752217f9feddb3bae7`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.38-799dfd8a-480w.webp` — `25b68d92d7aeeaa9c1c66cc17a1abfe804154b04`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.38-799dfd8a-640w.webp` — `98025ace85d7d0279848565f2dee0b3499e2b418`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.39-1-11d9d252-320w.webp` — `811ac0361106a92a19b9490dcc191dc4d93403b7`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.39-1-11d9d252-480w.webp` — `23c9ac9f88787512d768f2e2111ad6c893ee61c1`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.39-1-11d9d252-640w.webp` — `24bcd7816d19492c9d06bdc6fadcbc12516608fd`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.40-47b249e5-320w.webp` — `e21ccdc27d316b59b7f79f7d68691625df764ce3`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.40-47b249e5-480w.webp` — `188353c977a269156826347b363d358b9c3c87e3`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.40-47b249e5-640w.webp` — `e92623b273c715c02a7feb661e4ef6a5584a7c9f`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.42-47d7cd6f-320w.webp` — `c8c9bdb2e71652b0366e99a755e119409f574ca1`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.42-47d7cd6f-480w.webp` — `a87fdd19d3428d6f20ba6a9a0267dc6ad6fa61b0`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.42-47d7cd6f-640w.webp` — `04d11f57e99842f65243a30e8292411896085740`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.43-bf400f40-320w.webp` — `fe7e09965c6b3afd5b18f54430a998b62e5a417d`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.43-bf400f40-480w.webp` — `c360fa2fa73774199d44188f02e88a984268bfff`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.43-bf400f40-640w.webp` — `b8470ff32bfe9ba23bfebef73c1e5237d71dc897`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.45-a928af47-320w.webp` — `d70fe4409248648a6153b8e1372c57ac8a21aafc`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.45-a928af47-480w.webp` — `a6b74a12d8f41fb4058dcde0f0567f1f5e6aff07`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.45-a928af47-640w.webp` — `4d422c6e56f0d0f5387ffe45a325130a06c1229c`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.46-8227416d-320w.webp` — `4a08174924b730c641091d0db67d35e68ccbe61d`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.46-8227416d-480w.webp` — `6a43b82bd24e92366bcc61240317506cb7fe4972`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.46-8227416d-640w.webp` — `a809df0c5eb71c6f3a3d93f73a1d200d58921e94`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.46-8227416d-960w.webp` — `d0cd650fbd3a0d4ab785df4675443e6db8ffcd24`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.47-1-97ffd28d-320w.webp` — `6740d91a5be68334a43b742c8565a765d967dcbf`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.47-1-97ffd28d-480w.webp` — `3f022318850cc3106380e7fac19db8ca4f353b49`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.47-1-97ffd28d-640w.webp` — `c9db074652379ce0f00e7cdd72fc1a3c357650aa`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.49-51c5243a-320w.webp` — `2cc2a3c5d44344295f8bfe3753f31769c276cba6`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.49-51c5243a-480w.webp` — `4cfc174359389bb7feb2dfea2efbbabf6bf2bc6d`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.49-51c5243a-640w.webp` — `41ce5e223abf2ce7bf0482b454533c9f50546a05`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.49-51c5243a-960w.webp` — `858c92b23f93333e6852f7bddb030e67167816d4`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.50-60105930-320w.webp` — `c384e860493d92206090e5f8bf66a37992b78c94`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.50-60105930-480w.webp` — `1c54b0ee6428773acbcffdfeb9d94caf2ffab30e`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.50-60105930-640w.webp` — `70b9e8f2e5d0870d0f02a129155cba573a02f519`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.51-73104450-320w.webp` — `96c117c3067549552edb35f99cd4ed91b6ccdd42`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.51-73104450-480w.webp` — `32131f7707f36975ac230b0db069236683c2afd9`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.51-73104450-640w.webp` — `cb8bb0ec9270a3574f59276c2ef948441ce281bb`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.52-6435adab-320w.webp` — `fcf0ed24d5e42be083ad7c4c6627b45c6a0ad164`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.52-6435adab-480w.webp` — `02f8fd18bf9398c56a234afc446d23cba0a79459`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.52-6435adab-640w.webp` — `047f587b1458d04ab303af23f382cfa8acdaf252`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.54-022828e2-320w.webp` — `9044b6386308078ae3a1574d1ada59d3c28421b3`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.54-022828e2-480w.webp` — `6cf61be30a9782cb786384636edb055321325060`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.26.54-022828e2-640w.webp` — `9e6f79f918c048c0ad86b3492155a3b6b224118b`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.04-8e7252c4-320w.webp` — `b30b4fb46ca2a148000f9766e41852d52376af03`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.04-8e7252c4-480w.webp` — `f32eba503d4b427fa96b36f8c21dd6c5663c513b`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.04-8e7252c4-640w.webp` — `5f8ccacb994fdc3510ff862dd87471e3f7f88168`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.05-c6b7d30e-320w.webp` — `ebd31e2ba9bf796579308434843c0fc71104e1be`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.05-c6b7d30e-480w.webp` — `9152b2b07db43891255dfb86ab9911f8efeb9f4a`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.05-c6b7d30e-640w.webp` — `5acaddfc121167579f759edc5fa353b22f79c7bf`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.06-3d66cfa0-320w.webp` — `5b83e8c681c57d310cfc205acd0b65ef10d91141`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.06-3d66cfa0-480w.webp` — `532270d8ccfed82fd28261d1b469f403339b6a57`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.06-3d66cfa0-640w.webp` — `9e1453041da9bc4279fd3805f04675f0ad20783a`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.07-078bc554-320w.webp` — `922c368251d5c4dbc66eba3b684caa341fa6b3bf`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.07-078bc554-480w.webp` — `a7635027bcc80d8b590d474d56d4bace00e42ff2`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.07-078bc554-640w.webp` — `6c81d07dafa21d51f0b465999810746793e0e99d`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.07-078bc554-960w.webp` — `e5e45d2feffa253c9d10a56d1d7ad10a19ecc7e4`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.08-13804368-320w.webp` — `146689a79ed0ce33bb4b869fd98018ddf71e9628`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.08-13804368-480w.webp` — `cdb8a94244be1cfa147fab403e02e34dc54c5404`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.08-13804368-640w.webp` — `c14ad45785edf096f28b5f15730941aa41617db3`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.08-13804368-960w.webp` — `c350aa0c5ce73f521bd6f62f2386b4da50077771`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.09-b128d12e-320w.webp` — `d37dfe644e1d765cc34bc3c12ea2a22fa1469bb9`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.09-b128d12e-480w.webp` — `45006264f2412ce0a28de859ef5080f07b7a05a2`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.09-b128d12e-640w.webp` — `931e4940df59003a3f31b85075b5da55c03c5ae7`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.29-f75a326d-320w.webp` — `48bc73743f7e1987e2f23ffc1fc3f5142335eb1f`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.29-f75a326d-480w.webp` — `11212a2774205ac50de282fd7537d5de05c4fa6d`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.29-f75a326d-640w.webp` — `35a8ab706f36dad076181485cbb28a6f0b2b798c`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.30-989d7b9a-320w.webp` — `a01e7cb44f9dbec60fcf4d4e93c83388de7dff8b`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.30-989d7b9a-480w.webp` — `79262bc1c0f7644241832df2a3043f1abb726102`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.30-989d7b9a-640w.webp` — `fac4249b9e886f0e4669ab7dd58930f62fc79c29`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.31-017738a3-320w.webp` — `d119d2be0e25237929e0243e033baec35352ffe1`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.31-017738a3-480w.webp` — `4c807d0bebeb1533818576a60abd41e481c19f6e`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.31-017738a3-640w.webp` — `1b0a5b08bcb80208df36cf0a9b346ba73fd498f6`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.32-dfb6b026-320w.webp` — `8bf62d3c46299f66890b2fbd9c098a357a3e47eb`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.32-dfb6b026-480w.webp` — `77f5e61f28aaaed13b4e76de89dbb6bdd4d60af9`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.32-dfb6b026-640w.webp` — `187df4225a60745bbc3462a28ef036b472671947`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.33-c5f8bdd5-320w.webp` — `f8d3af64bc76bf89ababbda78f6faffec402dff5`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.33-c5f8bdd5-480w.webp` — `b5d1355d8553db85117c7a317856621c97cfa53c`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.33-c5f8bdd5-640w.webp` — `de2e027a6d57b774986cd47ecdbdfd026b40ccc0`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.34-ba230c0d-320w.webp` — `33e2cf9a82fa5627da86cf5b060394f1d35a9203`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.34-ba230c0d-480w.webp` — `a0d515f5192f3fcf49875f14f183cac699ad121c`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.34-ba230c0d-640w.webp` — `e9e6934b6750d0da248e3d8b94142e2700a47358`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.38-fd056810-320w.webp` — `4ddbf09dd462fcad700c516e1b981967e52f97fc`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.38-fd056810-480w.webp` — `44047034675c502f9d5821aa9787837bded77bbe`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.38-fd056810-640w.webp` — `29ab87539f31b0b66a01cf4815761ada24e0600e`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.44-e7aa07c8-320w.webp` — `82304544d1cda4c638914c7e7b24ebdf53b3a0e6`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.44-e7aa07c8-480w.webp` — `fc2f41e132d0691e7c3ff8328f393f96ca862852`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.44-e7aa07c8-640w.webp` — `b7d4daa85ef4134d7170683a1009d47055c29e42`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.45-7207267a-320w.webp` — `519d3f877e489f8562b7eab3832b99e307ec2ac4`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.45-7207267a-480w.webp` — `6a932a1e18fd9e5a2ba01f7dfb54afeb14e10fae`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.45-7207267a-640w.webp` — `a623121e3c729bab98d03ab7f58947ab7c44b0bc`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.45-7207267a-960w.webp` — `5d39d5fdbc0554935107fa3fcb829d8232bf2c14`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.48-8112dfbb-320w.webp` — `fa32c1e1a6ac43d269f66c9a175e3bd40eb51dda`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.48-8112dfbb-480w.webp` — `114c4787d6e213bf8ede15738feba458fbfe1727`
- `apps/web/public/media/optimized/web/responsive/WhatsApp-Image-2026-09-12-at-10.53.48-8112dfbb-640w.webp` — `91dd60df0cea42d9fc547ced9c90c1268749bd83`

## Derivados PR #4 conflitantes
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.23.51-121a8bba.webp`: base `0517e4ae91d67e22ae37faafb127b8212e3e1fb3`; PR4 `7167d7854d129dc94716614d7b7f96fb3ce05f97`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.24.30-df8e25a1.webp`: base `c15a4b47baeb36a0b97f75aa5087edc214a52646`; PR4 `00beae134662951b80ef210cb73cfcc99e0ce454`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.30-1-fc3283cf.webp`: base `25395c00cf1dac0c80deb626471c043395e7b82c`; PR4 `a602c07b512787391a07ab7d7ed83a45135f4538`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.30-606cc281.webp`: base `ffa56017563995d25d6351ddd5e6f44f00acc187`; PR4 `b21e1f24f494e4910d1568279578629baabff208`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.31-d476f468.webp`: base `e1b9235b7d0d7399b8df043f7e415154caa10ee6`; PR4 `48f741cfde0214384cce362fd50668aeb80b997e`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.32-1-8e7b7802.webp`: base `b62234815eb503ea5e4bc1e60f336590e7160c85`; PR4 `dc7906646a55daa065d7660fa87eade6f9c55928`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.32-bde00ee6.webp`: base `b06c42faaae2ed4e293004c4a984209ab181e80d`; PR4 `3055964f1b6b6b3191a68087d38fa111c99f27b2`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.33-a1b70797.webp`: base `a99186874def8afc6ec323e5a893bce440cf7a98`; PR4 `a2a1dee4e88fbde0bae52e7ad8b48400ab166d2e`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.34-a54adf88.webp`: base `42e471053826e2fbd95f01dbba9abef8f287a08c`; PR4 `00253f501b138a3403282794127173e18aac73ad`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.35-c4f9f102.webp`: base `1e0d6b1266b97c3fd0e741ca5927fe8f73c9a13a`; PR4 `d5f20d92b8f8758dfbc72f8c575eb713a2bce128`
- `apps/web/public/media/optimized/web/WhatsApp-Image-2026-09-12-at-10.26.36-dc1b7dd0.webp`: base `e47785d80d5e12fd29ea6cbb0ec931ffde432b2c`; PR4 `04127609c180f8c2ae32abb325aed32461d08332`

## Gates / próxima ação

- Baseline CI 36231365839 PASS no SHA base; visual 36231355268 PASS em outro SHA, não vale como gate final.
- Candidata: quality gates e visual pendentes de comprovação same-SHA.
- Validação local parcial (Node 24, 23/12/2026): PASS para mensagem/URL WhatsApp, datas válidas/inválidas, campos ausentes, valores excessivos, linhas injetadas, horário inválido e inspeção estática dos entrypoints públicos. Build/lint/typecheck/Vitest/PostgreSQL completos: NOT RUN localmente; acesso Git direto bloqueado pela cadeia TLS neste ambiente. CI deve executar na revisão candidata.
- Homologar frontend desktop/mobile, testar mensagem sem efetuar envio, revisar catálogo e dados confirmados, autorização de mídia e textos legais.
- Verificar trigger Cloudflare antes de qualquer deploy. Sem merge ou produção nesta etapa.
- Sem mudança no Supabase, Stripe, Vercel, DNS, monorepo ou contratação.

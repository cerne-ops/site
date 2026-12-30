# Documentação do Site CerneOps

Estado verificado em 2026-09-05 contra o código em `main`, o histórico Git e a produção pública.

## Fonte vigente

| Área | Fonte de autoridade | Estado verificado |
| --- | --- | --- |
| Operação local | [`run_site_local.md`](../directives/run_site_local.md) e [`deploy_local_preview.md`](../directives/deploy_local_preview.md) | Desenvolvimento via Vite; validação do build via `server.mjs` |
| Produção | [`deploy_vps.md`](../directives/deploy_vps.md) | VPS + Nginx + PM2, processo `cerne-site` |
| Versão pública | `src/lib/release.ts` e meta `cerneops-site-version` | `0.S1.41`, aguardando publicação; em produção segue a `0.S1.40`, desde 30/12/2026 |
| Catálogo público | [`Agentes/README.md`](../Agentes/README.md) e `Agentes/*.md` | 68 páginas documentadas |
| Demo | `src/components/site/DemoWorkspace.tsx` e artefatos gerados em `src/lib/` | Rota `/demo` e link direto `/demo/<agente>`, com os mesmos nomes de `/agentes/<agente>` |
| Analytics | `docs/GTM_EVENTOS_CERNEOPS.md` e `src/lib/analytics.ts` | Eventos implementados; `purchase` depende de confirmação confiável |

## Estado atual do Site

- Rotas principais confirmadas em produção: `/`, `/demo`, `/planos/trial`, `/planos/boost`, `/academia` e `/produtos/vestibulares`.
- `/produtos/vestibulares` apresenta o CerneOps Vestibulares; `/vestibulares` é a aplicação, servida por outro projeto.
- O Site é publicado só em PT-BR desde a `0.S1.41`: a chave de idioma saiu do cabeçalho e uma escolha antiga de inglês guardada no navegador deixa de valer. O catálogo de tradução EN-US continua em `src/lib/i18n.tsx`, sem uso; a remoção é limpeza à parte.
- Piloto de SEO (30/12/2026): seis páginas de `Agentes/*.md` (13, 18, 36, 41, 44 e 57) têm título de busca, descrição e abertura próprios. Nessas páginas, a linha `[[relacionado:<slug>]]` vira um link de texto com o nome oficial do Agente de destino; slug inexistente não gera link. As outras 62 páginas não mudaram e nova leva só com aprovação do Matheus.
- Em `/agentes/<slug>`, o convite do meio do texto entra sempre antes de um título, para não separar pergunta e resposta.
- A Demo mantém 68 exemplos e resultados próprios do Site, sem chamada ao Core. Exemplos em `src/lib/demo-scenarios.ts`, rótulos em `src/lib/demo-result-labels.ts`, resultados em `src/lib/core-demo-golden-results.generated.ts`.
- Ao mudar qualquer texto da Demo, rode `npm run qa:demo-results`: ele barra rótulo sem tradução, termo interno, campo vazio, palavra sem acento, dia da semana errado e conta que não fecha. As contas de cada agente ficam em `execution/qa_demo_contas.json`; ao mudar um número, atualize a conta.
- A abertura da Home em PT-BR e o topo de `/demo/<agente>` usam os resumos de `src/lib/demo-highlights.ts` (as três tarefas com aba na Home) e de `src/lib/demo-highlights-catalog.ts` (os demais Agentes, carregados só na demo e na busca por tarefa). Agente sem resumo mantém a tela anterior. O `qa:demo-results` barra valor que não esteja no exemplo. Em EN-US a Home segue com `HeroCarousel` e `Hero`.
- O número do botão de WhatsApp da Demo fica no mesmo arquivo. Sem número, o botão não aparece.
- A publicação vigente usa o adaptador Node de produção; `npm run preview` não é o caminho canônico deste repositório.

## Roadmap documental

Não há macroentrega funcional futura aprovada registrada neste repositório. Os próximos controles documentais são contínuos:

1. atualizar este índice quando uma entrega mudar comportamento, rota, topologia ou versão pública;
2. registrar planos encerrados em `docs/historico/`, sem tratá-los como instrução vigente;
3. manter SOPs em `directives/` alinhados ao runtime real;
4. validar links e evidências antes de mover ou renomear documentos;
5. manter planos futuros fora do histórico enquanto estiverem ativos.

## Documentos vigentes

- [`GTM_EVENTOS_CERNEOPS.md`](GTM_EVENTOS_CERNEOPS.md): contrato de eventos e configuração de GTM/GA4.
- [`LISTA_DE_ESPERA_VESTIBULARES.md`](LISTA_DE_ESPERA_VESTIBULARES.md): formulário, lista no Admin e como ligar.
- [`directives/README.md`](../directives/README.md): índice de SOPs operacionais.
- [`execution/README.md`](../execution/README.md): índice dos comandos determinísticos.
- [`Agentes/README.md`](../Agentes/README.md): índice das páginas públicas dos Agentes CerneOps.
- [`Agentes/AUDITORIA_SEO_AGENTES.md`](../Agentes/AUDITORIA_SEO_AGENTES.md): evidência de auditoria do conteúdo SEO.

## Histórico

Planos, auditorias e evidências de entregas concluídas ficam em `docs/historico/`. Eles preservam decisões e rastreabilidade, mas não substituem as fontes vigentes acima.

- [`historico/demo/`](historico/demo/): protótipo, snapshots, correções, renderizador e QA da Demo.
- [`historico/i18n-site-pt-br-en-us/`](historico/i18n-site-pt-br-en-us/): plano, checklist e auditoria da internacionalização publicada.

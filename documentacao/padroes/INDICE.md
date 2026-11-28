# Índice de padrões — o que extrair e de onde

> Mapa dos padrões já comprovados no projeto-piloto que devem virar
> `padroes/<tema>.md` aqui. Status: `[ ]` a extrair · `[x]` já extraído.
> Ao extrair: abstrair tudo (nenhum dado de cliente) e preencher
> O quê / Por quê / Passos / Pegadinhas / Onde foi usado (sem expor o cliente).

| # | Tema | Arquivo | Status | Onde está a fonte (projeto-piloto) |
|---|---|---|---|---|
| 1 | Ritual de migration (preflight → migration → pgTAP nas 2 bases antes do merge) | `ritual-migration.md` | [x] | AGENTS.md, "Fluxo obrigatório" + "Testes" |
| 2 | RLS deny-all por padrão + policy explícita | `rls-deny-all.md` | [ ] | migrations 0026/0028 (comentários de deny-all deliberado) |
| 3 | Staging-first: branch dev → CI → merge único de deploy | `staging-first-ci-merge.md` | [ ] | AGENTS.md, "Fluxo obrigatório" + "Regras permanentes" |
| 4 | E2E Playwright estruturado (helpers, TOTAL por suíte, cadeia, servidor 3000) | `e2e-playwright.md` | [ ] | AGENTS.md, "Testes" + `e2e/*.cjs` |
| 5 | Server action: validação em 2 etapas + valor nunca do navegador | `server-action-2-etapas.md` | [ ] | `src/app/checkout/actions.ts` (cotar/finalizar) |
| 6 | Webhook idempotente: HMAC + fail-closed (503/401) + replay = duplicado | `webhook-idempotente.md` | [ ] | webhooks de pagamento/email/marketplace |
| 7 | Importador retomável contra WAF (checkpoint, rate-limit, retomada) | `importador-retomavel-waf.md` | [ ] | `scripts/importar-frete-correios.cjs` |
| 8 | RBAC + middleware fail-closed (sessão → papel → 403; 503 sem env) | `rbac-fail-closed.md` | [ ] | `src/middleware.ts` + matriz de rotas |
| 9 | Escolha obrigatória de modalidade (armadilha do default silencioso) | `escolha-obrigatoria.md` | [ ] | `CheckoutForm.tsx` + EN-01 (`vendas/actions.ts`) |
| 10 | Auditoria com "padrão de ouro" (só conta executado; veredito por módulo) | `auditoria-padrao-de-ouro.md` | [ ] | formato das auditorias CISA |
| 11 | Documentação viva de 4 arquivos + regra "mudou a realidade → atualiza" | `docs-vivas.md` | [ ] | os 4 documentos do projeto-piloto |
| 12 | Helper da query API (pwsh 7 vs PS 5.1) | — | [x] já coberto em `ritual-migration.md` | AGENTS.md, fluxo obrigatório item 4 |

**Regra:** toda entrega que resolve algo reutilizável → nova linha na tabela +
arquivo em `padroes/` + linha no `HISTORICO.md`.

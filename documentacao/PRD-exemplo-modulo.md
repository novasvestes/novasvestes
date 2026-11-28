# PRD — `[NOME DO MÓDULO]` (Bloco `[N]`)

> MODELO — gere o PRD do primeiro módulo a construir no projeto novo. Confira o
> número LIVRE da migration na pasta antes de escrever. Substitua `[colchetes]`.

**Status:** v1 — pronto para execução · **Data:** `[AAAA-MM-DD]` · **Autor:** `[quem decidiu]`
**Migração:** `[NNNN_nome_do_modulo].sql` (conferir a numeração real na pasta ANTES —
sempre o próximo número livre; regra 2 do AGENTS.md).
**Depende do cliente:** `[N]` decisões nomeadas no fim (§`[X]`) — sem elas o M1 roda
com defaults documentados.

---

## 1. Contexto — o que já existe hoje

| Peça | Estado | Onde |
|---|---|---|
| `[feature/tela que já existe]` | Entregue (+ E2E `[N]`/`[N]`) | `[rota]` + `[arquivo]` |
| `[entidade de dados]` | Entregue | tabela `[nome]` |
| `[função/rotina]` | Entregue (migration `[NNNN]`) | `[arquivo]` |
| `[o que falta]` | **Não existe** | – |

## 2. Problema

`[2-4 linhas: por que este módulo é necessário — a dor real do negócio hoje, com o
caminho manual que existe (arquivo:linha do workaround atual, se houver).]`

## 3. Objetivos e métricas

1. `[objetivo mensurável]` — métrica: `[N]` / `[como medir]`.
2. `[objetivo 2]`
3. **Não é objetivo (M1):** `[o que fica para M2 — alinhar expectativa já aqui]`.

## 4. Usuários e permissões

| Papel | O que faz | O que NÃO faz |
|---|---|---|
| `[master]` | `[ações]` | `[ações bloqueadas]` |
| `[operador]` | `[ações]` | `[403 em …]` |
| `[público/anon]` | `[se aplicar]` | deny-all |

## 5. Escopo — M1 em `[N]` entregas

### 5.1 `[Primeira entrega]`
`[requisitos pontuais — cada um com a regra de validação explícita]`

### 5.2 `[Segunda entrega]`
`[requisitos]`

### 5.3 `[Terceira entrega]`
`[requisitos]`

### 5.4 `[Integrações — M2, fora do M1]`
`[o que foi cogitado e fica de fora]`

## 6. Fora de escopo (M1)

- `[item 1 — por que fica de fora]`
- `[item 2]`

## 7. Modelo de dados — migration `[NNNN_nome].sql`

- Tabelas: `[tabela_a]` (`[colunas essenciais + checks de domínio]`),
  `[tabela_b]` (`[…]`) — **RLS deny-all** (nenhuma policy; escrita só via
  server action com `service_role`), auditoria em `[tabela de log]` com
  `before/after` por operação.
- Relacionamentos: `[1:N …]`; `tenant_id` em toda tabela de negócio (regra 2 do AGENTS.md).
- Trilha: `preflight/[NNNN]_preflight.sql` → migration → `tests/[NNNN]_test.sql`
  (pgTAP ~`[N]` asserts: tabelas + RLS + CHECKs + transição inválida + cascade)
  **nas duas bases**.
- Rollback: `rollback/[NNNN]_rollback.sql` (reversível enquanto `[condição]`).

## 8. Regras de negócio (resumo)

1. `[regra 1 — a invariante, em uma frase]`
2. `[regra 2]`
3. **Nunca** `[a armadilha clássica deste domínio — ex.: valor vindo do navegador]`.

## 9. UI e contrato de testes

- `[tela/rota]` com `data-testid="[id]"` nos elementos que o E2E encosta; estados:
  vazio, carregando, erro (que **não** esconde o caminho alternativo), 390px sem rolagem.
- Feedback: toast em `[ação]`, bloqueio de submit com mensagem `[…) ]`.

## 10. Testes

| Suíte | asserts | Cobre |
|---|---|---|
| pgTAP `[NNNN]_test.sql` | ~`[N]` | tabelas, RLS deny-all, CHECKs, cascade, audit |
| E2E nova `e2e/[nome].cjs` | ~`[N]` | `[lista concreta de checks: gate de login, validações, transições, busca, 390px, limpeza]` |
| Regressão | suíte completa | `npm run e2e` entra com `[nome]` ([N] → [N+1] suítes; contador vira `[N]` + ~`[N]`) |

## 11. Decisões que dependem do cliente (defaults aplicáveis sem resposta)

1. **`[decisão 1]`** — opções `[A|B]`; **default sem resposta: `[A]`** — muda com um
   clique em `[onde]`.
2. **`[decisão 2]`** — `[opções]`; **default: `[B]`**.
3. **`[decisão 3]`** — `[opções]`; **default: `[X]`**.

## 12. Estimativa

- **1.1 `[entrega]`:** ~`[N]` h
- **1.2 `[entrega]`:** ~`[N]` h
- **1.3 `[entrega]`:** ~`[N]` h
- **1.4 E2E nova + pgTAP + regressão:** ~`[N]` h
- **Total M1: ~`[N]` h** em staging-first (sem tocar `[módulo sensível]`; produção só
  na ritual da `[NNNN]`).

*Referências: `roadmap-enterprise.md` (Entrega `[DD/MM]`), `auditoria-cisa-[AAAA-MM-DD].html`
(Bloco `[N]`), AGENTS.md staging (padrões RLS/audit/E2E).*

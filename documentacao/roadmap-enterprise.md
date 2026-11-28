# Roadmap Enterprise — `[NOME DO PROJETO]` (ponta a ponta)

> MODELO — gere o roadmap do projeto novo verificando o código (o que existe vs. gap).
> Fases com status real, entregas datadas, contadores só de execução. Substitua `[colchetes]`.

**Projeto:** `[NOME]` (`[razão social]`)
**Data:** `[AAAA-MM-DD]` · **Última atualização:** `[AAAA-MM-DD]` (o que mudou — ex.: última entrega)
**Status:** `[APROVADO pelo cliente como visão de longo prazo | em revisão]`
**Escopo declarado:** `[lista literal: canais, módulos, o que o cliente pediu]`
**Documentos-irmãos:** `parecer-acesso-enterprise.md` (acesso/identidade),
`[identidade].md` · **Doc viva:** mudou a realidade → atualiza este arquivo.

---

## 1. Diagnóstico (verificado no código em `[AAAA-MM-DD]`)

```
EXISTE HOJE                                      NÃO EXISTE (gap)
───────────────────────────────────────────      ────────────────────────────────
`[rota/feature que já funciona]`                 `[gap 1 — ex.: checkout]`
`[stack + banco + auth]`                         `[gap 2 — ex.: estoque]`
`[CI + testes]`                                  `[gap 3 — ex.: financeiro]`
`[o que mais foi conferido]`                     `[fiscal/LGPD/…]`
```

## 2. Blueprints prontos (reusar, não reinventar)

- Do acervo do time: `[caminho/referência]` — `[o que dá pra reaproveitar]`.
- Padrões internos já provados: `[ex.: deny-all + pgTAP por migration, E2E com helper X]`.

## 3. Fases

### F1 — `[controle de acesso]` · ~`[N]` dias — **`[CONCLUÍDA DD/MM/AAAA`]** (`[N]`/`[N]` E2E + smoke `[N]`/`[N]`; pendências: `[lista]`)
1. `[entrega detalhada 1 — migration, telas, regras]`
2. `[entrega 2]`
3. **Aceite:** `[como o cliente/roteiro comprovou que funciona]`

### F2 — `[vendas pela internet]` · ~`[N]` dias — **`[PARCIAL DD/MM/AAAA]`**
1. `[o que já está no ar]`
2. **Falta (credenciais/decisões):** `[o que depende de terceiro]`
3. **Aceite:** `[roteiro de aceite]`

### F3 — `[estoque + logística]` · ~`[N]` dias — **`[prevista DD/MM]`**
1. `[escopo]`

### F4 — `[financeiro]` · ~`[N]` dias
1. `[escopo]`

_(cada fase: escopo → o que já saiu com status → falta → aceite. Status sempre datado)_

### Entrega `[DD/MM/AAAA]` — `[nome curto da entrega]` · **`[CONCLUÍDA]`**
- Publicada em produção (merge `staging` → `main`, deploy success, suíte completa
  **`[N]`/`[N]`**, migrations `[NNNN]` em produção com pgTAP **`[N]`/`[N]`**).
- **`[o que foi entregue — com números: testes, rotas, tabelas]`**
- **Pendências abertas:** `[lista datada — riscar quando resolver com ~~riscado~~
  + RESOLVIDA em DD/MM]`

### Entrega `[DD/MM/AAAA]` — `[próxima entrega]` · **`[EM CURSO|CONCLUÍDA]`**
- `[mesmo padrão]`

## 4. Trilhos contínuos (toda fase, ~10% do esforço)

1. **Segurança:** senha mínima, MFA admin, service-role só no servidor, CSP/headers,
   rate limit, backups com RPO/RTO testados, alertas + runbook.
2. **LGPD:** termos/privacidade, consentimento de cookies, direito de exclusão/exportação, DPO.
3. **Testes:** pgTAP nos invariantes de cada migration · E2E dos fluxos críticos ·
   carga antes de campanha.
4. **Observabilidade:** erros (Sentry ou equivalente), uptime/latência, logs com
   correlation id, métricas de negócio.
5. **Governança:** fluxo staging-first obrigatório (AGENTS.md), CI verde, merge manual
   em `main`, portão de aceite por fase.

---

## 5. Ordem e dependências (por que esta sequência)

```
F1 (controle) ─► F2 (vende) ─► F3 (estoque/logística) ─► F4 (caixa/financeiro)
                                      │                        │
                                      └► F5 (canal B)          └► F6 (recorrência)
```

`[Explique em 2-3 linhas por que esta ordem — o que depende do quê. O que é o último
e por quê (ex.: exige catálogo+estoque+fiscal sólidos, sem isso vira dívida).]`

**Estimativa total das fases `[F1–F6]`:** ~`[N]` dias úteis de desenvolvimento contínuo
(escopo reativo do cliente — bugs/ajustes — fica fora; ritmo real: validar a cada portão).

## Pendências abertas (visão única — atualizar a cada entrega)

- `[pendência 1 — quem destrava: cliente/contador/credencial]`
- `[pendência 2]`
- `[pendência 3 — datar a resolução ao ocorrer]`

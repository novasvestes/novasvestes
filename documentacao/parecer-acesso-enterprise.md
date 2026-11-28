# Parecer Técnico — Plano de Acesso, Identidade e Evolução Enterprise

> MODELO — gere o parecer do projeto novo verificando TUDO no código e nos bancos antes
> de escrever. Substitua `[colchetes]` e datade cada bloco. Nada de estimativa: o que
> não foi verificado, não entra.

**Projeto:** `[NOME]` (`[razão social]`)
**Data:** `[AAAA-MM-DD]` · **Última atualização:** `[AAAA-MM-DD]` (o que mudou nesta data)
**Status:** Fase `[N]` executada em `[data]` (commit `[hash]`) · Fase `[N]` `[PARCIAL|CONCLUÍDA|pendente]`
**Escopo declarado pelo cliente:** `[lista literal do que o cliente pediu]`
**Documentos-irmãos:** `roadmap-enterprise.md` (produto de ponta a ponta),
`[paleta/identidade].md` · **Doc viva:** mudou a realidade → atualiza este arquivo.

---

## 1. Diagnóstico (estado em `[AAAA-MM-DD]` — verificado no código e nos bancos)

```
ACESSO HOJE                                  VEREDITO
─────────────────────────────────────────     ─────────────────────────────────
`[rota pública]`  ─── ABERTO   ◄──            FALHA CRÍTICA: `[o que qualquer
                                              visitante consegue fazer]`.

`[rota admin]`    ─── ABERTO   ◄──            `[por que é ruim]`

`[rota]`          ─── SEM PAPEL ◄──           `[risco]`
```

_(preencha com o que existia NA DATA da 1ª sessão — é a linha de base da auditoria)_

## 2. Arquitetura-alvo de autenticação e autorização

```
                        ┌──────────────────────────────┐
   Navegador ──────────►│  middleware (edge)           │
   /login  (público)    │  1. sessão ativa?            │
                        │  2. papel operacional?       │
                        └──────┬───────────┬───────────┘
                    sem sessão │           │ com sessão + papel OK
                               ▼           ▼
                          redirect      ┌──────────────────────────┐
                          /login?next=  │ Rotas protegidas:        │
                                        │ `[lista por fase]`       │
                                        └───────────┬──────────────┘
                                                    ▼
   ┌──────────────────── Banco (PostgreSQL) ───────────────────────┐
   │ auth ──1:1──► profiles (tenant_id, role)                      │
   │              RLS: leitura do próprio perfil;                  │
   │              escrita SOMENTE service_role (servidor)          │
   │ demais tabelas: RLS deny-all por padrão                       │
   └───────────────────────────────────────────────────────────────┘
```

**Decisões técnicas:**

1. **Auth do provedor** (`[Supabase Auth|equivalente]`) — sessão em cookie via `[lib]`.
   Sem JWT próprio, sem tabela de senha nossa.
2. **Tabela `profiles`** (migration `[000N]`) — espelha o auth (FK `on delete cascade`),
   carrega `tenant_id` e `role` com `check` constraint. Roles iniciais: `[master | …]`.
3. **RLS** — deny-all por padrão; só policy é o usuário ler o **próprio perfil**
   (exigido pelo middleware). Escrita via `service_role`.
4. **Middleware fail-closed** — sem env: 503. Sem sessão: redirect `/login`.
   Sessão sem papel operacional: 403.

## 3. Cronograma cronológico

```
[DD/MM/AAAA]  FASE 0 ──► `[o que tranca/protege na 1ª sessão]`     [esta sessão]

[DD/MM/AAAA]  FASE 1 ──► `[migration de papéis + tela de login + master]`
                          `[senha exibida 1x, fora do repo]; E2E; CI; deploy.`

[DD/MM/AAAA]  FASE 2 ─► `[RBAC operacional: console de usuários, verificação
                          por módulo, trilha de auditoria]`
                          `[CONCLUÍDA em DD/MM — adiantada; o que ficou pendente]`

[DD/MM/AAAA]  FASE 3 ─► `[operação: as entregas que o cliente pediu]`
                          `[executada parcialmente: lista o que já saiu e o que sobra]`

[2027]  FASE 4 ───────► Enterprise/internacional:
                        `[i18n, multi-moeda, SSO, auditoria imutável, …]`

[DD/MM/AAAA]  `[NOME DA ENTREGA]` (fora do cronograma) ─► `[o que saiu nesta data]:
                        `[evidência: números, testes]`; `[o que restou]`.
```

_(padrão: cada fase datada; executou antes do previsto → anote entre colchetes o que
sobrou; entrega fora de fase → bloco próprio datado)_

## 4. Matriz de papéis × módulos (alvo fase 3)

| Papel | `[Módulo A]` | `[Módulo B]` | `[Módulo C]` | `[Módulo D]` |
|---|---|---|---|---|
| master | ✔ | ✔ | ✔ | ✔ |
| gerente | ✔ | ✔ | ✔ | – |
| `[papel]` | `[✔/leitura/–]` | | | |
| `[papel]` | | | | |

## 5. Regras permanentes adotadas

1. Nenhum acesso operacional público — tudo atrás de sessão + papel.
2. Segredos só em env (dashboard do provedor / `.env.local`, nunca no repo).
3. Senha do master: gerada, exibida **uma vez**, trocada pelo próprio no primeiro acesso.
4. Migration nasce em staging (listando a numeração real da pasta), validada, e só
   depois replicada em produção ANTES do merge que deploya.
5. Todo este plano é vivo: mudou a realidade → atualiza este parecer + AGENTS.md.
   Roadmap de produto ponta a ponta: ver `roadmap-enterprise.md` (`[AAAA-MM-DD]`).

## 6. Execução desta data (`[AAAA-MM-DD]`)

- [x] `[entrega 1 — com migration/E2E/deploy]`
- [x] `[entrega 2]`
- [ ] `[pendência 1 — de quem é a ação]`

---

## Pendências nomeadas ao cliente (itens que só ele destrava)

1. `[credencial/decisão 1]` — sem ela, `[o que fica fail-closed/bloqueado]`.
2. `[credencial/decisão 2]` — `[impacto]`.
3. `[parâmetro técnico que só especialista define — ex.: tributário]`.

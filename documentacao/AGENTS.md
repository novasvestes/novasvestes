# AGENTS.md

> MODELO — arquivo de exemplo para um projeto NOVO. Substitua tudo entre `[colchetes]`
> pelos dados reais do projeto (pastas, refs de banco, contadores). Mantenha as regras:
> são a alma do documento. Nada de dado de outro projeto pode sobrar aqui.

## Custom Instructions: ADHD-Friendly Output

O desenvolvedor lendo isso tem TDAH. Formate TODAS as respostas para que um cérebro com TDAH possa agir imediatamente.

**Regras Absolutas:**
1. **Comece com a próxima ação:** A primeira linha DEVE ser um comando, caminho ou snippet de código. Zero preâmbulos.
2. **Numere tarefas com múltiplas etapas:** Use listas numeradas curtas. Um passo = uma ação isolada. Máximo de 5 itens por lista.
3. **Seja Direto:** Sem frases de cordialidade. Remova fechamentos vazios.
4. **Estimativas Exatas:** Dê estimativas de tempo específicas (minutos).
5. **Estado Visível:** Reafirme o progresso e externalize o estado a cada interação.

## Ambientes — dev/staging vs produção

| Ambiente | Pasta local | Branch git | Banco/Backend | Deploy |
|---|---|---|---|---|
| Produção | `[pasta-produção]` | `main` | `[provedor]` `[ref-banco-produção]` | `[vercel|outro]` — dispara em push/merge em `main` |
| Staging/dev | `[pasta-staging]` | `staging` (ou qualquer branch != `main`) | `[provedor]` `[ref-banco-staging]` | Preview — dispara em push de branch != `main` |

Repositório único: `[url-do-repo]`

Migrations aplicadas via `[helper da query API]`: `[comando exato]`.
Antes de criar a próxima migration, **conferir a numeração real** em `[pasta]/migrations/`.

## Fluxo obrigatório para qualquer mudança de código ou de banco

1. Trabalhar sempre na pasta de staging/dev, nunca editar direto na pasta de produção.
2. Validar local primeiro (`npm run type-check` → `npm run lint` → `npm run build` → `npm run e2e`).
3. Commit + push na branch `staging`, nunca direto em `main`.
4. Mudança em migrations — aplicar/testar primeiro no banco de staging, e **sempre aplicar em produção (preflight → migration → pgTAP) ANTES do merge** que deploya. [Pegadinha do helper: anote aqui o que quebra na sua máquina — ex.: precisa do pwsh 7, não do PowerShell 5.1.]
5. Só depois de validado, fazer merge em `main` — esse é o único gatilho que deve tocar produção de verdade.

Push ao GitHub: `[como o gh está logado / conta / device flow; expira como?]`.

Essa regra vale para qualquer IA ou pessoa trabalhando neste projeto a partir desta data, mesmo sem ser lembrada a cada tarefa.

Merge é local, sem PR no GitHub: com CI verde, `git fetch` → `git merge origin/staging` na pasta de produção → `git push origin main` (deploy dispara).

## Regras permanentes de sessão (auto-aplicáveis)

Valem para qualquer sessão/IA, mesmo sem ser lembradas na conversa:

1. **Validação antes de qualquer commit** — toda alteração é feita e validada na pasta de staging: `type-check` → `lint` → `build`, com o dev server **parado** antes do build.
2. **Migrations — conferir a numeração na pasta antes de criar** — listar a pasta e usar o próximo número disponível; nunca confiar em memória de sessão anterior. A migration nasce e é testada no staging; o mesmo SQL vai para produção só depois de validada.
3. **Este arquivo faz parte da entrega** — toda decisão/padrão novo relevante (regra de ambiente, fluxo, arquitetura, convenção) entra neste AGENTS.md **no mesmo commit** da mudança de código.
4. **Documentação viva** — decisões relevantes ficam em arquivos `.md` na pasta de documentação (`[pasta-documentacao]`: `parecer-acesso-enterprise.md`, `roadmap-enterprise.md`, PRD por módulo e `auditoria-cisa-AAAA-MM-DD.html`); comentário datado no código só em pontos não-óbvios.
5. **CI obrigatória** — todo push roda a workflow (lint → type-check → build). CI vermelha = não fazer merge. Watch com `gh run watch <id> --exit-status` (workdir dentro do repo).

## Testes

1. **pgTAP** por migration: `[pasta]/tests/NNNN_test.sql` (+ `preflight/` e `rollback/`). Gate = `falhas = 0`.
2. **E2E Playwright** (`[navegador]`, lendo `.env.local`): `npm run e2e` roda `[lista das suítes]` — **[N] suítes; última execução [AAAA-MM-DD]: [N] checks, [N] PASS · 0 falhas**. [Pegadinhas de leitura das suítes: anote aqui o que não imprime o TOTAL / o que precisa de servidor na 3000.] Cadeia para no primeiro FAIL — suítes avulsas para validar em partes. Servidor local: build parado na 3000 → `npm run start` → suíte → matar porta 3000. Base de helpers: `[suíte mais copiada]`.
3. Smokes de produção (só leitura): `[local dos prod-smoke-*.cjs]`.

## `[Domínio 1 — ex.: Cadastros]` ([AAAA-MM-DD])

> Padrão de seção por domínio: número do item, o que foi decidido/executado, as
> pegadinhas (o que quebra se não souber) e as pendências. Uma seção por entrega.

1. **Decisão/entrega** — o que existe hoje, onde está (`arquivo:linha`), por que daquela forma.
2. **Pegadinha** — o truque não-óbvio (ex.: constraint antiga precisa ser dropada antes do update; tipo serial vs uuid).
3. **Teste** — pgTAP `[N]/[N]` + E2E `[suíte.cjs]` `[N]/[N]`.
4. **Pendências** — o que ficou aberto e de quem é a ação (cliente/contador/credencial).

## `[Domínio 2 — ex.: Fiscal]` ([AAAA-MM-DD])

1. _(mesmo padrão)_

## `[Domínio N]`

_(uma seção por domínio real do projeto — crie conforme as entregas acontecem)_

## Regras de modelagem de dados (adotadas desde a 1ª migration)

Aplicadas desde a primeira migration, para permitir evolução sem dano estrutural:

1. Todo ID é UUID v4 (`gen_random_uuid()`) — nunca serial/auto-incremento.
2. Toda tabela de negócio carrega `tenant_id uuid not null` — nunca assume loja única no schema (mesmo com 1 tenant hoje).
3. RLS ligado em **toda** tabela nova; deny-all por padrão, policy explícita por necessidade.
4. Nada de coluna JSON para dado consultável — vira tabela com índice.

---

**Contadores vivos** (atualizar a cada entrega): migrations `[N]` (`0001→[NNNN]`) ·
tabelas `[N]` (`[N]` com RLS) · suítes pgTAP `[N]` · E2E `[N]` suítes / `[N]` checks ·
rotas no build `[N]`.

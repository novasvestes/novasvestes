# AGENTS.md — Nova Vestes³

> Memória operacional do projeto. Atualizado em 2026-11-28. Toda decisão relevante de ambiente, fluxo ou convenção entra aqui no mesmo commit da mudança.
> Regras gerais de trabalho do Joaquim: `I:\treinamentos\joaquim\guia-ia-joaquim.md` (seções 1, 3, 4 e 9 valem para este projeto).

## Formato de resposta (TDAH)

1. Primeira linha = próxima ação: comando, caminho ou trecho de código. Sem preâmbulo.
2. Listas numeradas curtas, máximo 5 itens por lista.
3. Estimativas em minutos, exemplo: `(2 min)`.
4. Estado visível em cada resposta: `**Estado:** X/Y concluídos.`
5. Um comando por vez. Espere o resultado antes do próximo passo.

## Ambientes — produção vs staging

| Ambiente | Pasta local | Branch git | Supabase (project ref) | Deploy |
|---|---|---|---|---|
| Produção | `I:\projetos\novasvestes_3\produção` (vazia, sem worktree) | `main` | `npkqkaojbzsotpjvdwcd` | Vercel (não configurado ainda) — dispara em merge em `main` |
| Staging | `I:\projetos\novasvestes_3\staging` (worktree da branch `staging`, app Next.js criado) | `staging` | `msxbtsrvidumqsvknkbm` | Preview Vercel — dispara em push de branch != `main` (não configurado ainda) |

Repositório git local: `I:\projetos\novasvestes_3` (branch `main`, 2 commits).
Remote `origin`: `https://github.com/novasvestes/novasvestes.git` (repo do cliente, criado vazio, público — ver pendência 6).
Remote `padroes`: `https://github.com/connection-cyber-so/novasvestes-padroes.git` (biblioteca de padrões, só referência).

**Decisão de worktree (2026-11-28):** `staging\` é `git worktree` da branch `staging`, criada a partir de `main`. `produção\` não recebe worktree: a raiz já está em `main`, e o deploy de produção sai do `main` pela Vercel. A pasta `produção\` fica vazia. A pasta `staging\` está no `.gitignore` da raiz.


### Regras de ambiente

1. Trabalhar só na pasta de staging. Nunca editar `produção\` diretamente.
2. Toda instrução de SQL diz o ambiente por extenso. Antes de rodar, conferir o nome do projeto no topo do Supabase. Se aparecer PRODUCTION quando era staging, parar.
3. Produção só recebe mudança depois de validada em staging e com "pode" explícito do Joaquim para aquela ação.
4. Merge em `main` é o único gatilho de deploy de produção.

## Fluxo obrigatório para qualquer mudança de código ou banco

1. Confirmar a pasta de trabalho (staging) antes de escrever qualquer arquivo.
2. Validar local: `npm run type-check` → `npm run lint` → `npm run build` (com o dev server parado).
3. Commit + push na branch `staging`. Nunca commit direto em `main`.
4. Migration: aplicar e testar em staging primeiro. Só depois, o mesmo SQL vai para produção, com backup antes.
5. Merge em `main` só depois de CI verde.

## Regras permanentes de sessão

1. **Validação antes de commit:** type-check → lint → build, na pasta de staging.
2. **Migrations — numeração:** listar a pasta de migrations antes de criar. Usar o próximo número livre. Não confiar em memória de sessão anterior.
3. **Este arquivo faz parte da entrega:** decisão nova de ambiente, fluxo ou convenção entra aqui no mesmo commit.
4. **Documentação viva:** decisões ficam em `documentacao/` (`parecer-tecnico-novasvestes.md` na raiz do projeto, mais os modelos copiados de `_fonte/_modelos/` quando forem usados). Comentário datado no código só em ponto não óbvio.
5. **Segredos fora do repo:** nenhuma chave, senha ou connection string em arquivo versionado, comando ou mensagem. Chaves ficam em `.env.local` (ignorado pelo git).
6. **Scripts PowerShell:** só ASCII em `.ps1`, `.bat`, `.cmd`. Ao gravar arquivo que outra ferramenta lê (TS, JSON, YAML), usar `Set-Content -Encoding utf8` ou `Out-File -Encoding utf8`. Nunca `>` sozinho (grava UTF-16).
7. **Ambiente de comandos (Windows, PowerShell 5.1):** primeira linha do bloco é `Set-Location` com caminho absoluto. Sem `&&`, sem `export`, sem `ls`/`cat` em bloco de PowerShell.
8. **Ação destrutiva** (push, merge, deploy, SQL em produção, `git reset --hard`, `Remove-Item`): uma linha explicando o efeito e pedindo "pode".

## Regras de modelagem de dados (adotadas desde a 1ª migration)

1. Todo ID é UUID v4 (`gen_random_uuid()`). Nunca serial.
2. Toda tabela de negócio tem `tenant_id uuid not null`, mesmo com uma loja só.
3. RLS ligado em toda tabela nova. Deny-all por padrão, policy explícita por necessidade.
4. Dado consultável não vai em coluna JSON. Vira tabela com índice.
5. Tamanho e cor: tipo enumerado ou ordenação numérica explícita. Nunca texto livre (ver pegadinha 1 abaixo).

## Pegadinhas conhecidas (do parecer técnico)

1. **Tamanho/cor como varchar:** `order by size` ordena `10, 12, 14, 38, 40, 42` errado. Usar enum no banco desde a migration 001 ou `CAST` na consulta.
2. **Moderação de depoimentos:** tabela com `status` (`pending`, `approved`, `rejected`) e RLS restrito ao papel `master`. Sem isso, nada vai ao ar.
3. **Estoque físico + online:** começar com ajuste manual pelo admin. Automatizar (fila, Docker) só depois. Reserva de 15 min no carrinho é decisão pendente do cliente.

## Testes

Estado atual (2026-11-28): app Next.js 16 criado em `staging\` (TypeScript, Tailwind, ESLint, App Router), ainda **não commitado**. Validado: `npm run type-check` ok, `npm run lint` ok, `npm run build` ok (rotas `/` e `/_not-found`). Nenhuma suíte pgTAP ou E2E ainda.

1. Scripts: `type-check` (roda `next typegen` e depois `tsc --noEmit`), `lint`, `build`.
2. pgTAP por migration: `supabase/tests/NNNN_test.sql`. Gate: `falhas = 0`.
3. E2E Playwright: `npm run e2e`. Criar quando a primeira tela de negócio existir.
4. Regra: nunca declarar "passou" sem a saída real do comando.
5. Dev server parado antes do `npm run build`.

## Pendências de decisão (quem resolve)

| # | Pendência | Quem decide |
|---|---|---|
| 1 | Remote oficial | **Resolvido 2026-11-28:** `origin` = `novasvestes/novasvestes` |
| 2 | Estratégia de branches das pastas | **Resolvido 2026-11-28:** `staging\` = worktree; `produção\` sem worktree |
| 3 | Escopo do MVP (Fase 1 do parecer) | Cliente |
| 4 | Domínio `novasvestes3.com.br` ou `.com` | Cliente |
| 5 | Rotação das chaves publicáveis que aparecem no parecer (ver nota abaixo) | Joaquim |
| 6 | Repo `novasvestes/novasvestes` está **público**. Decidir se vira privado antes do primeiro push | Joaquim |
| 7 | Commit do app e dos docs ainda não feito (branch `staging` e `main`) | Joaquim |

Nota de segurança: `parecer-tecnico-novasvestes.md` contém as chaves publicáveis dos dois projetos Supabase. Chave publicável é pública por desenho, mas o guia pede que chaves não fiquem em arquivo versionado. Decidir se o parecer sai do repo ou se as chaves são trocadas.

## Contadores vivos

Migrations: 0 · Tabelas com RLS: 0 · Suítes pgTAP: 0 · Suítes E2E: 0 · Rotas no build: 2 (`/`, `/_not-found`).
Atualizar quando houver código.

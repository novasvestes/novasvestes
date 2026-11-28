# Padrão de Trabalho — Nova Vestes³

**Data:** 2026-11-28 (atualizado após setup do staging)

## Contexto

Projeto: `I:\projetos\novasvestes_3` — e-commerce de moda cristã (loja física em Itabaiana-SE + online).
Stack planejada (parecer técnico): Next.js + TypeScript + Supabase + Vercel + Mercado Pago + Resend.
Estado do código: app Next.js 16 criado em `staging\` (branch `staging`), **não commitado**. Sem Supabase, sem telas de negócio.

## Regras aplicadas (guia do Joaquim)

| Regra | Aplicação no projeto |
|---|---|
| Primeira linha = próxima ação, máximo 5 itens, estimativas em minutos | Formato das respostas da IA neste projeto |
| Um comando por vez, espera o resultado | Fluxo de setup do Supabase, Next.js e Vercel |
| PowerShell 5.1: `Set-Location` absoluto, sem `&&` | Todo bloco de comando para o Joaquim |
| Scripts `.ps1` só ASCII; gravar com `-Encoding utf8` | Scripts de setup e backup |
| Trabalhar só em `staging\`, nunca em `produção\` | Worktree `staging` + pasta `produção` vazia |
| Ação destrutiva exige "pode" explícito | Push, merge, deploy, SQL em produção |
| Nenhum segredo em comando ou arquivo versionado | Chaves Supabase ficam fora do repo |

Não entraram neste projeto as seções do guia específicas de outros clientes (CETADP, copy de LP) nem o resumo do portfolio Connection Cyber.

## Decisões tomadas (2026-11-28)

1. **Remote:** `origin` = `https://github.com/novasvestes/novasvestes.git` (repo do cliente, vazio, público). O antigo `origin` virou `padroes` (`connection-cyber-so/novasvestes-padroes`).
2. **Worktree:** `staging\` = `git worktree` da branch `staging`, criada a partir de `main`. `produção\` fica vazia, sem worktree: deploy de produção sai do `main` pela Vercel.
3. **Setup do app:** gerado em diretório temporário (o `create-next-app` recusa pasta com arquivos) e copiado para `staging\`. `.gitignore` da raiz ignora `/staging/`.
4. **Script `type-check`:** roda `next typegen && tsc --noEmit`, para funcionar em clone limpo.

## Arquivos do padrão

| Arquivo | Estado |
|---|---|
| `documentacao\AGENTS.md` | Preenchido com dados reais (2026-11-28) |
| `documentacao\RESUMO_PADRAO_TRABALHO.md` | Este arquivo |
| `staging\AGENTS.md` | Gerado pelo Next.js (aponta para a documentação da versão instalada). Não é a memória do projeto |
| `parecer-tecnico-novasvestes.md` (raiz) | Existe. Contém chaves publicáveis Supabase, ver pendência 5 |

## Validação do setup (saída real)

- `npm run type-check`: exit 0
- `npm run lint`: exit 0
- `npm run build`: exit 0. Rotas: `/` e `/_not-found`

## Pendências abertas

1. Commit: app na branch `staging` e docs na branch `main` (ainda não feito).
2. Decidir se o repo `novasvestes/novasvestes` vira privado antes do primeiro push (está público).
3. Rotação das chaves publicáveis que aparecem no parecer.
4. Escopo do MVP e domínio: decisão do cliente.

## Próximos passos

1. Commitar o app em `staging` e os docs em `main`, depois de você responder "pode" (1 min).
2. Configurar o Supabase do staging (`msxbtsrvidumqsvknkbm`) com a CLI, passo a passo (15 min).
3. Migration 001 com `size_enum` desde o início (pegadinha 1 do parecer).

## Estado

**Estado:** 5/7 concluídos.

- [x] Regras do guia Joaquim mapeadas para o projeto
- [x] `documentacao\AGENTS.md` preenchido
- [x] Remote oficial definido
- [x] Estratégia de worktree definida
- [x] Setup do app em `staging\` validado (type-check, lint, build)
- [ ] Commit do app e dos docs
- [ ] Supabase do staging conectado

Observação: o parecer técnico marca as semanas W1 a W6 como ✅ (concluídas), mas o código foi criado só hoje. Corrigir o parecer ou marcar como planejado.
